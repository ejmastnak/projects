import { writeFile } from "node:fs/promises";
import { routes } from "../routes.js";

export default function redirects() {
  const redirects = new Map();
  for (const [path, route] of Object.entries(routes)) {
    if (route.type !== "implicit") continue;
    redirects.set(path, route.canonical);
    redirects.set(path + "/", route.canonical);
  }

  return {
    name: "redirects",
    hooks: {
      // Mirror Cloudflare Pages' _redirects during local development.
      "astro:server:setup"({ server }) {
        function redirect(req, res, next) {
          const { pathname, search } = new URL(req.url, "http://localhost");
          const target = redirects.get(pathname);
          if (!target) return next();
          res.writeHead(308, { Location: target + search });
          res.end();
        }
        // Astro prepends its trailing-slash check after the setup hook.
        // Old links with a final slash need to redirect before that check.
        server.httpServer?.once("listening", () => {
          server.middlewares.stack.unshift({ route: "", handle: redirect });
        });
      },
      async "astro:build:done"({ dir }) {
        const rules = Array.from(redirects, ([from, to]) => `${from} ${to} 308\n`);
        await writeFile(new URL("_redirects", dir), rules.join(""));
      },
    },
  };
}
