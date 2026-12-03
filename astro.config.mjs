import { defineConfig } from 'astro/config';

export default defineConfig({
  compressHTML: true,
  // A CSP do Vercel (vercel.json) bloqueia scripts inline: força o script a sair em arquivo separado.
  vite: {
    build: { assetsInlineLimit: 0 },
  },
  build: {
    inlineStylesheets: 'never',
  },
});
