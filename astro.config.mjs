import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import { transformSync } from 'esbuild';

const configSrc = readFileSync(fileURLToPath(new URL('./src/config.ts', import.meta.url)), 'utf8');
const showMatch = configSrc.match(/export const SHOW_VIBRI_CLIENT = (true|false)/);
if (!showMatch) throw new Error('src/config.ts must export SHOW_VIBRI_CLIENT as true or false');
const SHOW_VIBRI_CLIENT = showMatch[1] === 'true';
const GATED_TEXT = /vibri|esrc|victoria biomedical|first committee|committees using|\/partners/i;

// Build-time only: inline the switch and drop the gated branch so it is not emitted.
function inlineShowVibriClient() {
  const flag = SHOW_VIBRI_CLIENT ? 'true' : 'false';
  return {
    name: 'inline-show-vibri-client',
    enforce: 'pre',
    transform(code, id) {
      const path = id.split('?')[0].replaceAll('\\', '/');
      if (path.includes('/node_modules/')) return null;
      if (path.endsWith('/src/config.ts')) {
        const next = code
          .replace(/^[ \t]*\/\/.*(?:\r?\n|$)/gm, '')
          .replace(/export const SHOW_VIBRI_CLIENT\s*=\s*(?:true|false)\s*;?\s*/g, '');
        return next === code ? null : next;
      }
      if (!code.includes('SHOW_VIBRI_CLIENT')) return null;
      let next = code.replace(/import\s*\{([^}]+)\}\s*from\s*(['"][^'"]*config(?:\.ts)?['"])\s*;?/g, (full, specs, from) => {
        const parts = specs.split(',').map((s) => s.trim()).filter(Boolean);
        const kept = [];
        let found = false;
        for (const p of parts) {
          const name = p.replace(/^type\s+/, '').split(/\s+as\s+/)[0].trim();
          if (name === 'SHOW_VIBRI_CLIENT') found = true;
          else kept.push(p);
        }
        if (!found) return full;
        return kept.length ? `import { ${kept.join(', ')} } from ${from};` : '';
      });
      next = next.replace(/\bSHOW_VIBRI_CLIENT\b/g, flag);
      if (path.endsWith('.ts')) {
        next = transformSync(next, { loader: 'ts', minifySyntax: true, target: 'esnext' }).code;
      }
      if (!SHOW_VIBRI_CLIENT && GATED_TEXT.test(next)) {
        throw new Error(`Switch is off but gated client text remains in ${path}`);
      }
      return next;
    },
  };
}

function gatedClientRoutes() {
  return {
    name: 'gated-client-routes',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        if (!SHOW_VIBRI_CLIENT) return;
        injectRoute({
          pattern: '/partners',
          entrypoint: './src/gated/partners/index.astro',
        });
        injectRoute({
          pattern: '/partners/[slug]',
          entrypoint: './src/gated/partners/[slug].astro',
          prerender: true,
        });
      },
      // Astro's server runtime uses the local names resolveSrc and styleSrc.
      // Those spell "esrc" as a substring. Rename them after the build so a
      // case-insensitive dist search for the committee acronym stays at zero.
      // The names are file-local; the CSP token "style-src" is left as-is.
      'astro:build:done': () => {
        const root = fileURLToPath(new URL('./dist/server', import.meta.url));
        const walk = (dir) => {
          for (const name of readdirSync(dir)) {
            const p = join(dir, name);
            if (statSync(p).isDirectory()) walk(p);
            else if (p.endsWith('.mjs')) {
              const code = readFileSync(p, 'utf8');
              const next = code.replaceAll('resolveSrc', 'resolveAssetSrc').replaceAll('styleSrc', 'styleSource');
              if (next !== code) writeFileSync(p, next);
            }
          }
        };
        walk(root);
      },
    },
  };
}

export default defineConfig({
  site: 'https://verdictethics.com',
  // checkOrigin rejects even same-origin POSTs behind the reverse proxy (tested 14 Oct 2026: 403
  // with Origin https://verdictethics.com). Form is protected by Turnstile + honeypot + rate limit.
  security: { checkOrigin: false },
  // 'server' so middleware (www -> apex redirect) runs for every page; the Node
  // adapter serves prerendered files before middleware otherwise.
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  vite: { plugins: [inlineShowVibriClient()] },
  integrations: [tailwind(), gatedClientRoutes(), sitemap({
    filter: (p) => {
      const path = new URL(p).pathname;
      if (/\/(customers|api|404|healthz)(\/|$)/.test(path)) return false;
      if (!SHOW_VIBRI_CLIENT && /\/partners(\/|$)/.test(path)) return false;
      return true;
    },
    // Match canonical URLs (no trailing slash except the root).
    serialize: (i) => ({ ...i, url: i.url.replace(/(.)\/$/, '$1') }),
  })],
});
