import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://verdictethics.com',
  security: { checkOrigin: true }, // verified behind Railway: same-origin POSTs to /api/contact pass
  // 'server' so middleware (www -> apex redirect) runs for every page; the Node
  // adapter serves prerendered files before middleware otherwise.
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  integrations: [tailwind(), sitemap({ filter: (p) => !p.includes('/customers/') })],
});
