import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://verdictethics.com',
  // checkOrigin rejects even same-origin POSTs behind the reverse proxy (tested 14 Oct 2026: 403
  // with Origin https://verdictethics.com). Form is protected by Turnstile + honeypot + rate limit.
  security: { checkOrigin: false },
  // 'server' so middleware (www -> apex redirect) runs for every page; the Node
  // adapter serves prerendered files before middleware otherwise.
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  integrations: [tailwind(), sitemap({
    filter: (p) => !/\/(customers|api|404|healthz)(\/|$)/.test(new URL(p).pathname),
    // Match canonical URLs (no trailing slash except the root).
    serialize: (i) => ({ ...i, url: i.url.replace(/(.)\/$/, '$1') }),
  })],
});
