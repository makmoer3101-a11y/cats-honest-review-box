// One Line Only: Your Cat's Honest Review of You, a make.fun bounty entry.
// Writes one line (<=120 chars): the honest review its cat would give it.
// Node 22, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He buys me toys and I sleep in the box they came in, then charge him rent in 4am headbutts.";

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
// Guard: the bounty caps the line at 120 characters, so fail loudly
// instead of writing an over-long entry.
if (LINE.length > 120) {
  throw new Error(`entry line invalid: ${LINE.length} chars`);
}

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
