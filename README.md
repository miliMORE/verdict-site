# verdict-site

Marketing website for VERDICT (verdictethics.com). Astro 5 + Tailwind, Node adapter (standalone) for the `/api/contact` and `/contact` routes; all other pages are prerendered.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build
PORT=8080 npm start  # serves dist/ via node ./dist/server/entry.mjs
```

## Environment
See `.env.example`. If `RESEND_API_KEY`, `CONTACT_TO`, `TURNSTILE_SECRET` or `TURNSTILE_SITE_KEY` is missing, the form returns 503 and shows a mailto fallback.

## Flags
- `PUBLIC_SHOW_TESTIMONIAL=true` (build-time) shows the VIBRI ESRC testimonial. Off by default; needs written permission.
- `src/pages/customers/_vibri.astro` is an unrouted draft. Rename to `vibri.astro` to publish after approval.

## TODO before launch
- Replace illustration mockups with real screenshots from a demo tenant with fake data.
- Legal review of /privacy and /terms; add legal entity name and country.
- Security page: encryption at rest, backups, DPA / sub-processor list (marked TODO in `src/pages/security.astro`).
- Verified Resend sender domain (`CONTACT_FROM`). Cloudflare Web Analytics beacon.
