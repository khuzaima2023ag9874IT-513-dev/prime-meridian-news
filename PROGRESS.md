# Progress

Current phase: 0 — Setup and checks (deployed to staging; remaining: GitHub push + green CI, A0 values)

Staging URL: https://newsroom-staging.primemeridiannews.workers.dev

## Plan for Phase 0

1. Check current stable versions and OpenNext adapter support; propose A5 adjustments.
2. Scaffold Next.js 16 + OpenNext Cloudflare: pnpm, TS strict, ESLint, Prettier, Tailwind v4, Vitest, Playwright.
3. Zod-validated env, `.env.example`, `.dev.vars.example`, CLAUDE.md, PROGRESS.md.
4. GitHub Actions CI with bundle-size report.
5. Owner's manual setup list (`docs/SETUP.md`).

## Done

- Version and adapter research → `docs/decisions/0001-phase-0-adjustments.md` (needs approval).
- Project scaffold written by hand following the OpenNext manual-setup docs: `package.json`,
  `next.config.ts`, `open-next.config.ts`, `wrangler.jsonc`, `tsconfig.json` (strict +
  `noUncheckedIndexedAccess`), ESLint flat config (with a rule blocking db imports in pages),
  Prettier, Tailwind v4 via PostCSS, Vitest, Playwright.
- Placeholder homepage (one h1, skip link, `lang="en-US"`, noindex) and `/api/v1/health`.
- `src/lib/env.ts`: Zod schemas for every variable through Phase 11; later-phase ones optional.
  Unit tests cover defaults, blank values, and that error messages never echo secret values.
- CI: typecheck, lint, format check, unit tests, `next build`, Worker build + bundle-size
  report (job summary), Playwright e2e on desktop and mobile Chromium.
- Folder skeleton from A5 (empty module folders).
- `docs/MASTER_PROMPT.md` extracted from the PDF (tables flattened — replace with a clean export).
- Verified on the owner's Windows laptop (2026-11-26): `pnpm install`, `pnpm dev`, typecheck,
  lint, 7/7 unit tests, `next build`, `pnpm preview` (Wrangler) all pass.
- First staging deploy to workers.dev succeeded (version 69408f71-c229-41de-87ec-4270cd3b4977).
- Windows fixes: `.npmrc` `node-linker=hoisted` (OpenNext cannot read pnpm symlinks on
  Windows); Developer Mode on; `bundle-size.mjs` starts pnpm through a shell on Windows;
  Playwright can use installed Edge locally via `PW_CHANNEL=msedge`.
- Page cache moved from R2 to Workers KV, because R2 needs a payment method (ADR 0001 addendum).

## Decisions (with reasons)

See ADR 0001. In short: no `proxy.ts`; KV page cache for now (R2 + regional cache before launch) + sharded-DO tag cache + DO queue; Cache
Components off until Phase 4 re-check; TS 7 for `tsc`, TS 6 API for tools; ESLint 9;
Next image optimizer off until the Phase 3 loader.

## Library versions in use (latest stable on npm, 2026-11-25)

| Package                            | Version                                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------------ |
| next / eslint-config-next          | 16.4.6 (includes Nov 3 2026 security fixes from 16.4.5)                                    |
| react / react-dom                  | 19.3.1                                                                                     |
| @opennextjs/cloudflare             | 1.20.19 installed (peer: next >=16.4.5, wrangler ^4.148.0)                                 |
| wrangler                           | 4.168.0 installed                                                                          |
| tailwindcss / @tailwindcss/postcss | 4.3.5                                                                                      |
| zod                                | 4.6.7                                                                                      |
| typescript                         | 7.0.2 (`tsc`) + @typescript/typescript6 6.0.2 (API for tools)                              |
| eslint                             | 9.39.5 installed (npm marks 9.x deprecated; move to 10 after checking plugins)             |
| vitest                             | 5.1.2 installed                                                                            |
| @playwright/test                   | 1.65.1                                                                                     |
| prettier                           | 3.10.1                                                                                     |
| Phase 1 (not installed yet)        | drizzle-orm 0.45.4, drizzle-kit 0.31.11, @neondatabase/serverless 1.2.1, better-auth 1.7.x |

## Bundle size (compressed): 0.99 MB of 3 MB free / 10 MB paid (2026-11-26; total upload 4.77 MB, startup 85 ms)

## Known issues

- e2e: 4/6 pass locally; the 2 browser tests need a browser. Playwright's 207 MB download
  fails on the owner's connection; run locally with `$env:PW_CHANNEL="msedge"; pnpm test:e2e`.
  CI uses Playwright's own Chromium.
- KV page cache is eventually consistent (~60 s); switch to R2 once a payment method is on
  the Cloudflare account (needed anyway for Workers Paid at launch and R2 media in Phase 3).
- OpenNext warns it is "not fully compatible with Windows"; builds work with the fixes above.
  If Windows builds break later, deploy from GitHub Actions (Linux) instead.
- Yellow "internal Durable Objects … will not work in local development" warnings in
  `next dev`/`next build` are expected.
- SITE_NAME set to "Prime Meridian News" (2026-11-26). Other A0 values are still placeholders (`[DOMAIN]`, …).
- OpenNext and Cloudflare docs disagree on `proxy.ts` support (ADR 0001) — avoided for now.

## Manual steps for the owner

1. Push the project to a private GitHub repository (commit `pnpm-lock.yaml`, `.npmrc` and
   `cloudflare-env.d.ts`) and confirm the CI run is green.
2. Send the A0 project values; confirm SITE_NAME "Prime Meridian News"; approve ADR 0001.

## Next

Phase 0 sign-off (A0 values, ADR 0001 approval, Done-when checks), then Phase 1.
