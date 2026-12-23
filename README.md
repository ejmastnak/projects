# projects.ejmastnak

A site created in fall 2025 for documenting my building projects to share with friends, family, and acquaintances.
You'll find write-ups, photos, CAD plans, and the occasional story or anecdote of things I've built. 

## Editing the site in English and Slovene

Edit the text and image descriptions in `src/master-pages/`. The apartment sections live in `src/master-pages/attic-apartment/partials/`. Keep both languages together with `locale === "en" ? "English" : "Slovensko"` and keep section IDs the same so switching languages preserves the current anchor.

Routes live in `src/routes.js`. To translate another project, add its Slovene URL to the route group and create a wrapper in `src/pages/sl/` that imports the same master page as the English wrapper. Link to it by route group with `I18nLink` or `Project`. English-only projects automatically link to their English page and omit the language switcher.

The root page checks the saved language, then the browser's preferred languages, then falls back to English. The build generates `dist/sitemap.xml` and Cloudflare Pages redirects in `dist/_redirects`. Use the development server to test old URLs locally. Astro's static preview does not apply Cloudflare redirect rules.
