import { writeFile } from "node:fs/promises";
import { routeGroups } from "../routes.js";
import { getAlternates } from "../lib/routes.js";
import { DEFAULT_LOCALE, LOCALES } from "../i18n/config.js";

export default function sitemap() {
  let site;
  return {
    name: "sitemap",
    hooks: {
      "astro:config:done"({ config }) {
        site = config.site;
      },
      async "astro:build:done"({ dir }) {
        const urls = [];
        for (const [name, group] of Object.entries(routeGroups)) {
          const versions = getAlternates(name);
          if (!versions[DEFAULT_LOCALE]) throw new Error(`Missing default route for ${name}`);

          for (const [path, route] of Object.entries(group)) {
            if (route.type === "implicit") {
              if (route.canonical !== versions[route.locale]) throw new Error(`Invalid redirect for ${path}`);
              continue;
            }
            if (route.type === "ambiguous") {
              for (const locale of LOCALES) {
                if (!versions[locale] || versions[locale] !== route.canonical[locale]) {
                  throw new Error(`Invalid ${locale} destination for ${path}`);
                }
              }
            }
            if (route.excludeFromSitemap) continue;

            const alternates = Object.entries(versions).map(([lang, href]) =>
              `    <xhtml:link rel="alternate" hreflang="${lang}" href="${new URL(href, site)}" />`
            );
            urls.push(`  <url>
    <loc>${new URL(path, site)}</loc>
${alternates.join("\n")}
  </url>`);
          }
        }
        await writeFile(new URL("sitemap.xml", dir), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`);
      },
    },
  };
}
