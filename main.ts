// One Line, One Laugh — make.fun entry (u-deysumbrella-one-line-one-laugh-e0cdcda9)
// Writes a single funny line (1-140 chars, one line) to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Winner of a 10-candidate head-to-head judged by Groq gpt-oss-120b
// against the bounty judge's own criteria (fresh turn, lands in one read).
const LINE =
  "I told my plants I loved them and they still died, so now I just water my Wi-Fi router instead.";

// Gate: the sealed scorer requires UTF-8 text of 1-140 characters,
// not only white space, and the brief wants exactly one line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true }); // never remove the output folder itself
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Verify the round-trip: what the grader reads must be exactly the gated line.
import { readFileSync } from "node:fs";
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${LINE.length}-char line to ${outPath}`);
