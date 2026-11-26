import { NextResponse } from "next/server";

/**
 * Liveness check for smoke tests and uptime monitoring (D3).
 * Never touches the database, so it cannot wake Neon.
 */
export function GET() {
  return NextResponse.json(
    { status: "ok", version: "v1", env: process.env.APP_ENV ?? "unknown" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
