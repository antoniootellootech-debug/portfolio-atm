import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// Configuración estática pura (0 €/mes en Cloudflare Pages / Workers Static Assets).
// [EDITABLE]: Actualiza `site` con tu dominio final antes de desplegar.
export default defineConfig({
  site: 'https://antxon.dev',
  output: 'static',
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap(),
  ],
  build: {
    assets: '_astro',
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      target: 'es2020',
      cssMinify: true,
    },
  },
});
