# verdict-site

Marketing website for VERDICT (verdictethics.com). Astro 5 + Tailwind, Node adapter (standalone) for the `/api/contact` and `/contact` routes; all other pages are prerendered.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build
PORT=8080 npm start  # serves dist/ via node ./dist/server/entry.mjs
node --test scripts/contact-config.test.ts
```

## Environment
Names and examples only; see `.env.example`. Never commit real values.

Runtime variables are read when a request is handled (`process.env` inside the server). They are not baked into the client build. Set them on the host. Production rules apply when `import.meta.env.PROD` is true, which is the built server (`npm run build` then `npm start`, and the live site). `npm run dev` is development.

| Name | When it is required | Role |
|---|---|---|
| `RESEND_API_KEY` | Always, to send | Resend API key. |
| `CONTACT_TO` | Always, to send | Inbox that receives the enquiry. Comma-separated for more than one. |
| `CONTACT_FROM` | Production build | Sender. Format: `VERDICT <hello@send.verdictethics.com>` (an address on the verified `send.verdictethics.com` domain). In development only, if this is unset, the form uses Resend's test sender `VERDICT <onboarding@resend.dev>`. A production build never uses that fallback. |
| `TURNSTILE_SECRET` | Production build | Cloudflare Turnstile secret. |
| `TURNSTILE_SITE_KEY` | Production build | Cloudflare Turnstile site key. The widget is shown only when both Turnstile variables are set. |
| `HOST`, `PORT` | No | Listen address for `npm start`. The start script sets `HOST=0.0.0.0`. `PORT` defaults to 4321; `PORT=8080 npm start` is the usual local production-style serve. |

If `RESEND_API_KEY` or `CONTACT_TO` is missing, `POST /api/contact` returns **503** with `{ "ok": false, "error": "Our contact form is temporarily unavailable.", "mailto": "contact@verdictethics.com" }`. The contact page shows that sentence as text, with the word "Unavailable." and a mailto link (not colour alone). The server logs one warning naming the missing variables and does not log the enquiry. A production build returns that same response when either Turnstile variable or `CONTACT_FROM` is missing, so an unprotected post is not accepted. In development, missing Turnstile keys hide the widget and do not block the form.

Build-time: Astro inlines `PUBLIC_*` variables at build, and changing one means a rebuild. This site does not read any `PUBLIC_*` variable. `PUBLIC_SHOW_TESTIMONIAL` is a retired flag and has no effect. Which partner quotes can appear is set in `src/data/partners.ts`, not by an environment variable.

## TODO before launch
- Replace illustration mockups with real screenshots from a demo tenant with fake data.
- Legal review of /privacy and /terms; add legal entity name and country.
- Security page: encryption at rest, backups, DPA / sub-processor list (marked TODO in `src/pages/security.astro`).
- Set `CONTACT_FROM` to a sender on `send.verdictethics.com` for production. Cloudflare Web Analytics beacon.
