#!/usr/bin/env node
/**
 * Reports the compressed Worker size (A6). Run after `pnpm build:worker`.
 *
 * Uses `wrangler deploy --dry-run`, which bundles exactly what would be uploaded
 * without deploying, then reads Wrangler's own "gzip:" figure. If that line is
 * missing (Wrangler output changed), it gzips the dry-run output itself.
 *
 * Exit code: 0 under 3 MB; 0 with a warning between 3 MB and 10 MB (fits Workers
 * Paid only); 1 above 10 MB.
 */
import { execFileSync } from "node:child_process";
import { appendFileSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

const FREE_LIMIT = 3 * 1024 * 1024;
const PAID_LIMIT = 10 * 1024 * 1024;
const OUT_DIR = ".wrangler/dry-run";

rmSync(OUT_DIR, { recursive: true, force: true });

let output = "";
try {
  // On Windows, pnpm is a .cmd shim, which can only be started through a shell.
  // The arguments are fixed strings, so using the shell here is safe.
  output = execFileSync("pnpm", ["exec", "wrangler", "deploy", "--dry-run", "--outdir", OUT_DIR], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    shell: process.platform === "win32",
  });
} catch (error) {
  console.error("wrangler dry-run failed. Did you run `pnpm build:worker` first?");
  console.error(error.message ?? "");
  console.error(error.stdout ?? "", error.stderr ?? "");
  process.exit(1);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

let gzipBytes;
let source;
const match = output.match(/gzip:\s*([\d.]+)\s*KiB/i);
if (match) {
  gzipBytes = Math.round(Number(match[1]) * 1024);
  source = "wrangler";
} else {
  gzipBytes = walk(OUT_DIR)
    .filter((f) => !f.endsWith(".map"))
    .reduce((sum, f) => sum + gzipSync(readFileSync(f), { level: 9 }).length, 0);
  source = "computed";
}

const mb = (n) => (n / 1024 / 1024).toFixed(2);
let status = "OK — fits Workers Free (3 MB)";
let exitCode = 0;
if (gzipBytes > PAID_LIMIT) {
  status = "FAIL — over the Workers Paid limit (10 MB)";
  exitCode = 1;
} else if (gzipBytes > FREE_LIMIT) {
  status = "WARN — over Workers Free (3 MB); needs Workers Paid (10 MB)";
}

const line = `Worker bundle (compressed, ${source}): ${mb(gzipBytes)} MB of 3 MB free / 10 MB paid — ${status}`;
console.log(line);

if (process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Bundle size\n\n${line}\n`);
}
process.exit(exitCode);
