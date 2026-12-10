# AGENTS.md: verdict-site (miliMORE/verdict-site, private)

## What it is
Marketing website for the VERDICT ethics-review platform.

## Stack
- Astro 5 with the Node adapter (SSR), Tailwind CSS 3, GSAP. Node >= 18.20.
- Build runs a content guard: `scripts/claims-lint.mjs`.

## Commands (from package.json)
```
npm ci
npm run dev
npm run build          # astro build && node scripts/claims-lint.mjs
npm run lint:claims    # claims guard only
npm run preview
```

## Content rules
- Keep `claims-lint` passing. It blocks unproven claims (ISO, SOC 2, HIPAA, "compliant", SSO, two-factor, in-country, "#1", "leading", "certified"). Do not add such claims or widen its allow-list.
- Do not name Railway or other hosting vendors as the host; use neutral wording such as "reliable cloud infrastructure".
- Public contact is `contact@verdictethics.com`, not Collo's personal email. Say VERDICT is built by Internet Congress where the credit is shown.
- Do not name the organisations that use VERDICT.

## How work reaches main (all projects)
- Work on a branch. Open a **pull request** into `main`. **Never push or merge to `main` yourself.**
- Cursor cloud agents open PRs; local Cursor on Collo's PCs works on a branch too. Merging a PR into `main` happens only after Collo says **"ship it"** (Shipper/Docs bots: **"ship docs"** for docs).
- Grok Build is a backup only, not the default.
- Before opening a PR: run the checks listed above, keep the diff small and focused, and describe what changed and what you tested in the PR.
- Do not change repo visibility, delete branches, rewrite git history, or force-push.

## Secrets
- No secrets, passwords, API keys, tokens, `.env` files, database dumps or real exported data in code, commits, PR text, logs or screenshots.
- Config comes from environment variables. Use `.env.example` for names only. If you find a committed secret, do not repeat it; tell Collo.

## Accessibility (Collo is colour blind)
- Never rely on colour alone to show meaning or status. Add a text label, an icon, or both.
- Keep text and UI contrast high. Name colours in words in specs and reviews, not only as swatches.

## Hosting (added 2026-12-10)
- Production runs on Collo's Contabo VPS (Germany, EU) through Coolify, behind Traefik with Let's Encrypt certificates. Railway is retired: do not add Railway config, and do not name any hosting vendor in public copy.
- Coolify builds with Nixpacks, Node 22. Merged PRs are deployed from Coolify by the bots after Collo's "ship it".
- Secrets live only in Coolify environment variables. Never copy them into the repo.
