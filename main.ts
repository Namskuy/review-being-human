// Funniest One-Line Review of Being Human Wins — entry program.
// Writes one single-sentence product review of being a human, closing with
// a star rating, to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// Deterministic: one fixed literal, no network, no clock, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line from the funnel in FUNNEL.md (C23, tightened to exactly
// 25 whitespace tokens including the star glyph, 110 chars, one sentence).
// "3:24am" is the hyper-specific time anchor (lufiaq playbook: precision
// makes the absurd premise feel documented, not invented).
const LINE =
  "My snoring woke me up at 3:24am, my wife moved to the sofa in 2021, and the sofa snores back at me: one star ★";

// Guards: the brief's hard rules, checked before writing so a wrong line
// fails loudly instead of shipping a bad entry.
const tokens = LINE.split(/\s+/).filter(Boolean);
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars, gate is 1-180`);
}
if (tokens.length > 25) {
  throw new Error(`line is ${tokens.length} tokens, brief allows 25`);
}
if (LINE.includes("\n") || LINE.includes(".")) {
  throw new Error("line must be a single sentence with no full stop");
}
if (!/one star ★$/.test(LINE)) {
  throw new Error("line must close with its star rating");
}
// The rating must be exactly one star glyph, part of the joke: a second
// glyph (or a "★★★★★" tail) would change the rating the judge reads.
if ((LINE.match(/★/g) || []).length !== 1) {
  throw new Error("line must contain exactly one star glyph");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte-for-byte, so a silent write failure fails loudly.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt does not match the winning line");
}
