// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Dominio definitivo del sitio (p. ej. 'https://www.dominio.it'). Mientras esté vacío
// no se generan canonical, sitemap ni la imagen para compartir.
const SITE_URL = process.env.SITE_URL || '';

// https://astro.build/config
export default defineConfig({
  site: SITE_URL || undefined,

  i18n: {
    defaultLocale: 'it',
    locales: ['it'],
    routing: { prefixDefaultLocale: false },
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [sitemap()]
});
