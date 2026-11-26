import { describe, expect, it } from "vitest";
import { parsePublicEnv, parseServerEnv } from "@/lib/env";

describe("public environment", () => {
  it("applies safe defaults", () => {
    const env = parsePublicEnv({});
    expect(env.NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
    expect(env.NEXT_PUBLIC_ADS_ENABLED).toBe(false);
  });

  it("keeps ads off unless explicitly enabled", () => {
    expect(parsePublicEnv({ NEXT_PUBLIC_ADS_ENABLED: "true" }).NEXT_PUBLIC_ADS_ENABLED).toBe(true);
    expect(() => parsePublicEnv({ NEXT_PUBLIC_ADS_ENABLED: "yes" })).toThrow();
  });

  it("rejects a malformed site URL", () => {
    expect(() => parsePublicEnv({ NEXT_PUBLIC_SITE_URL: "not a url" })).toThrow(
      /NEXT_PUBLIC_SITE_URL/,
    );
  });
});

describe("server environment", () => {
  it("accepts an empty Phase 0 environment", () => {
    expect(parseServerEnv({}).APP_ENV).toBe("development");
  });

  it("treats blank values from .env files as unset", () => {
    const env = parseServerEnv({ DATABASE_URL: "", RESEND_API_KEY: "  " });
    expect(env.DATABASE_URL).toBeUndefined();
    expect(env.RESEND_API_KEY).toBeUndefined();
  });

  it("rejects a weak auth secret and a short SuperAdmin password", () => {
    expect(() => parseServerEnv({ BETTER_AUTH_SECRET: "short" })).toThrow(/BETTER_AUTH_SECRET/);
    expect(() => parseServerEnv({ SUPERADMIN_INITIAL_PASSWORD: "elevenchars" })).toThrow(
      /SUPERADMIN_INITIAL_PASSWORD/,
    );
  });

  it("names every invalid variable without echoing its value", () => {
    try {
      parseServerEnv({ DATABASE_URL: "postgres-secret-value", APP_ENV: "nope" });
      expect.unreachable();
    } catch (error) {
      const message = (error as Error).message;
      expect(message).toContain("DATABASE_URL");
      expect(message).toContain("APP_ENV");
      expect(message).not.toContain("postgres-secret-value");
    }
  });
});
