import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Rule from A5: no trailing slashes, apex canonical (www → apex is a Cloudflare redirect rule, Phase 11).
  trailingSlash: false,
  poweredByHeader: false,
  reactStrictMode: true,
  // Phase 3 replaces this with a custom loader that builds /cdn-cgi/image/ URLs (A6).
  // Until then, never run Next's built-in optimizer on Workers.
  images: {
    unoptimized: true,
  },
  async headers() {
    // Baseline security headers (D3). CSP arrives in Phase 10.
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;

// Gives `next dev` access to Cloudflare bindings (R2, Durable Objects) through Wrangler.
// See https://opennext.js.org/cloudflare/get-started
void initOpenNextCloudflareForDev();
