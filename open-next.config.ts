import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import kvIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/kv-incremental-cache";
import doShardedTagCache from "@opennextjs/cloudflare/overrides/tag-cache/do-sharded-tag-cache";
import doQueue from "@opennextjs/cloudflare/overrides/queue/do-queue";

/**
 * Caching setup (A5 rules 1, 2, 7). See docs/decisions/0001-phase-0-adjustments.md.
 *
 * - Incremental cache: Workers KV (binding NEXT_INC_CACHE_KV). Chosen because R2 needs a
 *   payment method on the account. KV is eventually consistent (updates can take up to
 *   about 60 seconds to reach every location), which OpenNext does not recommend for
 *   production. Switch to R2 + regional cache before launch:
 *     import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
 *     import { withRegionalCache } from "@opennextjs/cloudflare/overrides/incremental-cache/regional-cache";
 *     incrementalCache: withRegionalCache(r2IncrementalCache, { mode: "long-lived" }),
 * - Tag cache: sharded Durable Objects, needed for revalidateTag() on publish.
 *   SQLite-backed Durable Objects are available on Workers Free.
 * - Queue: Durable Object queue for time-based revalidation, with de-duplication.
 *
 * Automatic CDN cache purge (cachePurge) needs a custom domain zone and is
 * switched on in Phase 11. Cache interception stays on because we do not use PPR.
 */
export default defineCloudflareConfig({
  incrementalCache: kvIncrementalCache,
  queue: doQueue,
  tagCache: doShardedTagCache({ baseShardSize: 4 }),
  enableCacheInterception: true,
});
