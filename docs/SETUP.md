# Manual setup list (owner)

Do these once. Never paste keys or connection strings into a chat; put them in
`.env.local` / `.dev.vars` or set them with `pnpm wrangler secret put NAME`.

## Needed now (Phase 0)

1. **Install tools:** Node.js 22 LTS or newer, Git, and pnpm (`npm install -g pnpm@10.28.0`;
   `corepack enable` needs admin rights on Windows). On Windows, also turn on
   Settings → System → For developers → **Developer Mode**.
2. **GitHub:** create a private repository and push this folder to it.
3. **Cloudflare account** (free). Then in this folder:
   - `pnpm wrangler login`
   - `pnpm wrangler kv namespace create newsroom-next-cache --binding NEXT_INC_CACHE_KV --update-config`
     — Next.js page cache (KV for now; R2 needs a payment method, see ADR 0001 addendum)
4. **First local run:**
   - `pnpm install` (this creates `pnpm-lock.yaml`; commit it, or CI will fail)
   - `cp .env.example .env.local` and `cp .dev.vars.example .dev.vars`
   - `pnpm cf-typegen` (generates `cloudflare-env.d.ts`; commit it)
   - `pnpm dev` → http://localhost:3000 shows the placeholder page
   - `pnpm preview` → the same page running inside Wrangler (http://localhost:8787)
   - `pnpm check` and `pnpm test:e2e` must pass
5. **First staging deploy:** `pnpm deploy:staging` → note the `*.workers.dev` URL it prints.
   Then `pnpm build:worker && pnpm bundle-size` and paste the size line into PROGRESS.md.

## Needed by Phase 1

6. **Neon:** create a project (smallest compute, region closest to US East).
   Create branches **development**, **preview** and **production** (production = the
   default branch). Copy the pooled connection string for _development_ into `DATABASE_URL`.
7. **Resend:** add and verify your sending domain (DNS records on Cloudflare); create an
   API key with "sending access" only.
8. **Turnstile:** Cloudflare dashboard → Turnstile → add a widget for your domain and
   `localhost`; copy the site key and secret. (The test keys in `.env.example` work locally.)

## Needed by Phase 3

9. **Payment method on Cloudflare** (enables R2; R2's free allowance stays $0). Then **R2 buckets:** `newsroom-media` (public media; later served at `media.[DOMAIN]`) and
   `newsroom-backups` (private, never public).
   Create an R2 API token scoped to `newsroom-media` only (Object Read & Write).
10. **Domain on Cloudflare:** add the domain to Cloudflare and switch its nameservers.
    Then Images → Transformations → **enable for the zone**, so `/cdn-cgi/image/` URLs work.
