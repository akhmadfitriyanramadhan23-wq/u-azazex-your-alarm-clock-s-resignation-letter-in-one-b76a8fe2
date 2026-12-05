// Your Alarm Clock's Resignation Letter, In One Line — make.fun entry
// Writes a single line (<=199 chars) to /output/entry.txt.
// Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

const LINE =
  "Effective Monday, I resign: 1,847 snoozes in three years, and not once have you risen on the first ring. My final alarm sounds at 6:00 a.m. sharp, once only — the snooze button is yours to keep.";

// The gate rejects anything over 199 chars or whitespace-only, so fail
// loudly here instead of shipping an invalid entry.
if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
// Read back and verify: the file the judge reads must be exactly the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
