// Boost X 26/12 entry runner.
//
// The whole job is deliberately boring: check that POSTS.json at the
// repository root is well-formed, then copy it unchanged into the output
// directory. Copying the raw bytes (instead of re-serialising the parsed
// value) keeps the result deterministic — the same input file always
// yields exactly the same output file, run after run.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const entryDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(entryDir, "POSTS.json");

function fail(message: string): never {
  process.stderr.write(`error: ${message}\n`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(sourcePath, "utf8");
} catch {
  fail("POSTS.json is missing or unreadable at the repository root");
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("POSTS.json contains invalid JSON");
}

if (
  parsed === null ||
  typeof parsed !== "object" ||
  Array.isArray(parsed) ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  fail('POSTS.json must be a JSON object with a "posts" array');
}

const configured = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = configured
  ? isAbsolute(configured)
    ? configured
    : resolve(process.cwd(), configured)
  : resolve(process.cwd(), "out");

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
} catch (err) {
  const detail = err instanceof Error ? err.message : String(err);
  fail(`could not write POSTS.json to the output directory: ${detail}`);
}
