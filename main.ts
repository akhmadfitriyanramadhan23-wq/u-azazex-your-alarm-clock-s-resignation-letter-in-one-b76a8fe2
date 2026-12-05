// Your Alarm Clock's Resignation Letter, In One Line — a make.fun entry.
// Writes one line, 1–199 characters, to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR overrides the output directory).
// Node 22 stdlib only; deterministic, no network, no clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 199;

const LINE =
  "Effective Monday, 6:00 a.m., I resign: 1,461 mornings since 2022, nine snoozes each, and not one thank-you. The kettle takes my shift now — it boils, it whistles, and it knows when it is wanted.";

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(
    `line must be 1–${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the file must hold exactly the line, byte for byte.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the line");
}

console.log(`Wrote ${LINE.length} characters to ${outPath}`);
