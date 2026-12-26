// Content guardrail: fail the build if the rendered site makes a banned claim.
// Allowed only inside explicit "not available / not yet / no certification" statements, listed in ALLOW.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
const ROOT = 'dist/client';
const BANNED = [/\bISO\s?\d*/g, /\bSOC ?2\b/gi, /\bHIPAA\b/g, /\bcompliant\b/gi, /\bSSO\b/g, /\bin-country\b/gi, /#1\b/g, /\bleading\b/gi, /\bcertified\b/gi];
const ALLOW = [
  'Single sign-on (SSO)', 'In-country hosting', 'In-country hosting is not available today',
  'Is there single sign-on or two-factor sign-in?', 'Is VERDICT certified?',
  'Single sign-on (SSO) and SMS codes are not available today.',
];
// Usage: node scripts/claims-lint.mjs            -> prerendered pages in dist/client (runs after build)
//        node scripts/claims-lint.mjs <base-url> -> every URL in <base-url>/sitemap-0.xml (SSR pages too)
const base = process.argv[2];
const pages = [];
if (base) {
  const xml = await (await fetch(`${base}/sitemap-0.xml`)).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
  for (const u of urls) pages.push([u, await (await fetch(base + u)).text()]);
} else {
  (function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && pages.push([p, readFileSync(p, 'utf8')]); } })(ROOT);
}
const files = pages;
let bad = 0;
for (const [f, html] of pages) {
  let t = html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ').replace(/\s+/g, ' ');
  for (const a of ALLOW) t = t.split(a).join(' ');
  for (const re of BANNED) for (const m of t.matchAll(re)) { bad++; console.error(`claims-lint: ${f}: "${t.slice(Math.max(0, m.index - 60), m.index + 60).trim()}"`); }
}
console.log(`claims-lint: ${files.length} pages checked, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
