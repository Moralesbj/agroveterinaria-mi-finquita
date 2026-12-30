import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

const negocio = JSON.parse(fs.readFileSync(new URL('./src/data/negocio.json', import.meta.url), 'utf8'));
const propio = String(negocio.sitioWeb).includes('PENDIENTE') ? null : negocio.sitioWeb;
// Mientras no haya dominio se usa el que da Netlify, Vercel o Cloudflare al publicar.
const deVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
const site = propio ?? process.env.URL ?? deVercel ?? process.env.CF_PAGES_URL ?? 'https://mi-finquita.example';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
});
