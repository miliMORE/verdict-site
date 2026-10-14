import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://verdictethics.com',
  security: { checkOrigin: false }, // behind Railway/Cloudflare proxies; form protected by Turnstile + honeypot + rate limit
  // 'server' so middleware (www -> apex redirect) runs for every page; the Node
  // adapter serves prerendered files before middleware otherwise.
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  integrations: [tailwind(), sitemap({ filter: (p) => !p.includes('/customers/') })],
});
