import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Domínio oficial do site (usado em canonical, sitemap, robots e banner de compartilhamento).
// Fixo aqui porque a variável URL do Netlify ainda traz o nome automático antigo do site.
// Para trocar de domínio, mude esta linha ou defina SITE_URL no build.
const site = process.env.SITE_URL || 'https://paulagabrielainstrutora.netlify.app';

export default defineConfig({
  site,
  output: 'static',
  compressHTML: true,
  integrations: site ? [sitemap()] : [],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'auto' },
});
