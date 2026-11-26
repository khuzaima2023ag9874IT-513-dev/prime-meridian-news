import { z } from "zod";

/**
 * Environment variables, validated with Zod (A3 rule 6).
 *
 * Variables needed from a later phase are optional here and marked with the
 * phase that makes them required. When that phase starts, remove `.optional()`.
 * Every variable is documented in .env.example (Next.js) and .dev.vars.example (Wrangler).
 */

const url = z.url();

export const serverEnvSchema = z.object({
  APP_ENV: z.enum(["development", "staging", "production", "test"]).default("development"),

  // Phase 1 — database and auth
  DATABASE_URL: url.optional(),
  BETTER_AUTH_SECRET: z.string().min(32).optional(),
  BETTER_AUTH_URL: url.optional(),
  SUPERADMIN_EMAIL: z.email().optional(),
  SUPERADMIN_INITIAL_PASSWORD: z.string().min(12).optional(),
  RESEND_API_KEY: z.string().startsWith("re_").optional(),
  EMAIL_FROM: z.string().optional(),
  TURNSTILE_SECRET_KEY: z.string().optional(),

  // Phase 3 — media
  R2_ACCOUNT_ID: z.string().optional(),
  R2_ACCESS_KEY_ID: z.string().optional(),
  R2_SECRET_ACCESS_KEY: z.string().optional(),
  R2_MEDIA_BUCKET: z.string().optional(),

  // Phase 5 — SEO
  INDEXNOW_KEY: z.string().optional(),

  // Phase 6 / 9 — analytics (GA4 Data API service account, JSON string)
  GA4_PROPERTY_ID: z.string().optional(),
  GA4_SERVICE_ACCOUNT_JSON: z.string().optional(),

  // Phase 8 — web push
  VAPID_PRIVATE_KEY: z.string().optional(),
  VAPID_SUBJECT: z.string().optional(),

  // Phase 11 — automatic CDN cache purge (needs a custom domain)
  CACHE_PURGE_API_TOKEN: z.string().optional(),
  CACHE_PURGE_ZONE_ID: z.string().optional(),
});

export const publicEnvSchema = z.object({
  NEXT_PUBLIC_SITE_URL: url.default("http://localhost:3000"),
  NEXT_PUBLIC_SITE_NAME: z.string().min(1).default("Prime Meridian News"),
  // Phase 1
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().optional(),
  // Phase 3
  NEXT_PUBLIC_MEDIA_URL: url.optional(),
  // Phase 8
  NEXT_PUBLIC_VAPID_PUBLIC_KEY: z.string().optional(),
  // Phase 9
  NEXT_PUBLIC_GA4_MEASUREMENT_ID: z.string().optional(),
  NEXT_PUBLIC_ADSENSE_CLIENT: z.string().optional(),
  NEXT_PUBLIC_ADS_ENABLED: z
    .enum(["true", "false"])
    .default("false")
    .transform((v) => v === "true"),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;
export type PublicEnv = z.infer<typeof publicEnvSchema>;

function formatIssues(error: z.ZodError): string {
  return error.issues.map((i) => `  - ${i.path.join(".")}: ${i.message}`).join("\n");
}

/** `NAME=` in an env file means "not set", not "set to an empty string". */
function dropEmpty(source: Record<string, string | undefined>): Record<string, string> {
  return Object.fromEntries(
    Object.entries(source).filter((entry): entry is [string, string] => Boolean(entry[1]?.trim())),
  );
}

export function parseServerEnv(source: Record<string, string | undefined>): ServerEnv {
  const result = serverEnvSchema.safeParse(dropEmpty(source));
  if (!result.success) {
    throw new Error(`Invalid server environment variables:\n${formatIssues(result.error)}`);
  }
  return result.data;
}

export function parsePublicEnv(source: Record<string, string | undefined>): PublicEnv {
  const result = publicEnvSchema.safeParse(dropEmpty(source));
  if (!result.success) {
    throw new Error(`Invalid public environment variables:\n${formatIssues(result.error)}`);
  }
  return result.data;
}

/**
 * Public values must be read with literal `process.env.NEXT_PUBLIC_*` access so
 * Next.js can inline them into the browser bundle.
 */
export const publicEnv: PublicEnv = parsePublicEnv({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
  NEXT_PUBLIC_MEDIA_URL: process.env.NEXT_PUBLIC_MEDIA_URL,
  NEXT_PUBLIC_VAPID_PUBLIC_KEY: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
  NEXT_PUBLIC_GA4_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID,
  NEXT_PUBLIC_ADSENSE_CLIENT: process.env.NEXT_PUBLIC_ADSENSE_CLIENT,
  NEXT_PUBLIC_ADS_ENABLED: process.env.NEXT_PUBLIC_ADS_ENABLED,
});

let cachedServerEnv: ServerEnv | undefined;

/**
 * Server-only. Read lazily, because on Cloudflare Workers `process.env` is
 * populated per request by the OpenNext adapter.
 */
export function serverEnv(): ServerEnv {
  cachedServerEnv ??= parseServerEnv(process.env);
  return cachedServerEnv;
}
