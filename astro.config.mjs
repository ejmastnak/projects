import { defineConfig } from 'astro/config';

import { LOCALES, DEFAULT_LOCALE } from './src/i18n/config.js';
import sitemap from './src/integrations/sitemap.js';
import redirects from './src/integrations/redirects.js';

export default defineConfig({
  site: 'https://projects.ejmastnak.com',
  i18n: {
    locales: LOCALES,
    defaultLocale: DEFAULT_LOCALE,
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  trailingSlash: 'never',
  build: { format: 'file' },
  vite: {
    resolve: {
      alias: {
        '@': '/src',
      },
    },
  },
  integrations: [sitemap(), redirects()],
});
