import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://verdictethics.com',
  security: { checkOrigin: false }, // behind Railway/Cloudflare proxies; form protected by Turnstile + honeypot + rate limit
  output: 'static', // pages prerendered; /api/contact opts out (prerender = false)
  adapter: node({ mode: 'standalone' }),
  integrations: [tailwind(), sitemap({ filter: (p) => !p.includes('/customers/') })],
});
