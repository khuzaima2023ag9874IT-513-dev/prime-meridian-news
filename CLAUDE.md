# CLAUDE.md

Prime Meridian News — international news platform. Full spec: `docs/MASTER_PROMPT.md`. Status: `PROGRESS.md`.
**Current phase: 0 — Setup and checks.** Work only on the phase the owner names.

## Commands

- `pnpm dev` — Next.js dev server (http://localhost:3000)
- `pnpm preview` — build and run inside Wrangler/workerd (http://localhost:8787)
- `pnpm check` — typecheck + lint + unit tests + production build (must pass before ending a phase)
- `pnpm test:e2e` — Playwright (starts `next start`; run `pnpm build` first)
- `pnpm build:worker && pnpm bundle-size` — compressed Worker size vs 3 MB / 10 MB
- `pnpm deploy:staging` — deploy to workers.dev
- `pnpm cf-typegen` — regenerate `cloudflare-env.d.ts` after editing `wrangler.jsonc`

## Folder map

- `src/app/(site|account|admin)` public / reader / CMS routes · `src/app/api/v1` public JSON API
- `src/modules/<domain>/` schema, queries, actions, service, validators, permissions, types
- `src/components/{ui,site,admin}` · `src/lib/` env, db, auth, cache tags
- `drizzle/` migrations · `scripts/` seed, backup, bundle size · `tests/{unit,e2e,a11y}`
- `docs/decisions/` ADRs — read 0001 before touching caching or middleware

## Rules (short form — the spec wins on conflict)

- Verify library APIs in current docs before using them; record versions in PROGRESS.md.
- Reader page views never query the database. No cookies/headers in public page rendering.
- No `proxy.ts` (ADR 0001). Pages/components never import the db client (ESLint enforces).
- Zod on every server input; `requirePermission` at the top of every action/route handler.
- Never hard-code or commit secrets. No fake news content except labelled, removable DEMO seed.
- American English; US dates on screen, ISO in markup. TypeScript strict, no `any`.
- Ask when blocked; never silently drop a requirement. Small commits.
