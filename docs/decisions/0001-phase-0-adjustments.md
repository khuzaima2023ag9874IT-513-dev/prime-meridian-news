# ADR 0001 — Phase 0 findings and proposed adjustments to A5

Status: **proposed — needs owner approval** · Date: 2026-11-25

## What the OpenNext Cloudflare adapter supports today

Checked against opennext.js.org/cloudflare, the adapter's GitHub releases and npm metadata on 2026-11-25.

| Feature                                      | Status                                                                                                                      | Evidence                                                     |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Next.js 16                                   | Supported. `@opennextjs/cloudflare@1.20.18` requires `next >=16.4.5` on the 16.x line                                       | npm peerDependencies                                         |
| `proxy.ts` (Node middleware)                 | **Experimental** in OpenNext since 1.20.3. Cloudflare's own docs page still lists Node.js middleware as "not yet supported" | opennext.js.org vs developers.cloudflare.com (they disagree) |
| Cache Components / `'use cache'`             | Supported ("Composable Caching")                                                                                            | opennext.js.org                                              |
| ISR and time-based revalidation              | Supported; needs an incremental cache + queue                                                                               | opennext.js.org/cloudflare/caching                           |
| On-demand `revalidateTag` / `revalidatePath` | Supported through a tag cache (D1 or sharded Durable Objects)                                                               | opennext.js.org/cloudflare/caching                           |
| Automatic CDN purge after revalidation       | Supported, needs a custom-domain zone and a Cache Purge API token                                                           | opennext.js.org/cloudflare/caching                           |
| Image optimization                           | Supported through the Cloudflare Images binding                                                                             | opennext.js.org                                              |

## Proposed adjustments

1. **No `proxy.ts` at all.** Nothing in A5 actually requires one. The www → apex 301
   becomes a Cloudflare redirect rule; security headers come from `next.config.ts`
   `headers()`; admin and account protection stays in server code (`requirePermission`),
   which is where A3 rule 5 already requires it. This avoids depending on an experimental
   adapter feature that Cloudflare's docs still call unsupported. If a later phase truly
   needs request interception, we revisit with a fresh check.

2. **Caching components:** R2 incremental cache (with the regional Cache API layer),
   **sharded Durable Object tag cache**, and the **Durable Object queue**. SQLite-backed
   Durable Objects work on Workers Free (5 GB per account), so this fits the dev/staging
   plan. The alternative, a D1 tag cache, is fine for small sites but adds another
   database and does not de-duplicate queue requests. Automatic CDN purge is turned on in
   Phase 11, once a custom domain exists.

3. **Cache Components (`'use cache'`) stays off for now.** The November 3, 2026 Next.js
   security release fixed four Cache Components issues, and two adapter releases in
   October fixed Cache Components concurrency bugs. Phase 4 will use the classic
   tag-based ISR model (`fetch`/`unstable_cache` tags + `revalidateTag`), which maps
   directly onto A5 rule 2. We re-evaluate Cache Components at Phase 4 with a test that
   proves zero database queries per cached view.

4. **TypeScript 7 for type-checking, TypeScript 6 API for tools.** TypeScript 7.0.2 is
   the latest stable, but it ships no programmatic API yet, and typescript-eslint needs
   one. `package.json` aliases `typescript` to `@typescript/typescript6` (used by Next.js
   and ESLint) and `@typescript/native` to TypeScript 7 (provides `tsc`).

5. **ESLint 9, not 10.** `eslint-config-next@16.4.6` declares `eslint >=9`, but its
   plugin set has not been verified on ESLint 10. Upgrade once verified.

6. **Next.js image optimizer off** (`images.unoptimized`) until Phase 3 adds the custom
   `/cdn-cgi/image/` loader required by A6. This prevents accidental Images-binding calls.

## Not verified

- Whether Cloudflare's Workers Free terms restrict commercial use (irrelevant while
  staging carries no ads; production is on Workers Paid).
- Whether the scaffold builds without changes: this Phase 0 was written in an
  environment without package-registry access. The first `pnpm install && pnpm check`
  on the owner's machine is the real verification.

## Addendum — 2026-11-26, after the first install on the owner's machine

- **Page cache on Workers KV instead of R2.** Cloudflare requires a payment method before R2
  can be enabled. KV works on the free plan, but it is eventually consistent (updates can
  take up to ~60 s to reach every location), and OpenNext recommends R2 for production.
  **Before launch:** add a payment method (also required for Workers Paid and for R2
  media in Phase 3), then switch to `withRegionalCache(r2IncrementalCache, …)` — the
  snippet is in `open-next.config.ts`.
- **`node-linker=hoisted`** (`.npmrc`). OpenNext's Cloudflare build could not create or
  read pnpm's symlinked `node_modules` on Windows (EPERM / "Access is denied"). The hoisted
  layout has no symlinks. Windows Developer Mode is also on.
- The build verification noted under "Not verified" above is now done: install, typecheck,
  lint, unit tests, `next build`, Wrangler preview and a workers.dev deploy all succeeded.
