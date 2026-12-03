import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

// One-line wallet horoscope for next week: at most 20 words, 1-140 chars.
const ENTRY =
  "Mercury retrogrades into your portfolio: the coin you sold moons Tuesday, and 'just checking' becomes a 3am chart vigil.";
const MAX_CHARS = 140;

function fail(message: string): never {
  throw new Error(message);
}

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    fail(`entry is ${chars.length} characters, gate allows 1-${MAX_CHARS}`);
  }
  if (ENTRY.trim().length === 0) fail("entry is blank");
  if (ENTRY.includes("\n") || ENTRY.includes("\t") || ENTRY.includes("\r")) {
    fail("entry must be a single line");
  }
  if (/[\u0000-\u001f]/.test(ENTRY)) fail("entry has a control character");
  if (/ {2,}/.test(ENTRY)) fail("entry has a double space");
  if (ENTRY.split(/\s+/).length > 20) fail("entry is over 20 words");
  if (ENTRY !== ENTRY.trim()) fail("entry has stray surrounding whitespace");

  const arg = process.argv[2];
  const outPath = arg
    ? arg.endsWith(".txt")
      ? resolve(arg)
      : join(resolve(arg), "entry.txt")
    : join(resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output"), "entry.txt");

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
  chmodSync(outPath, 0o644);
}

main();
