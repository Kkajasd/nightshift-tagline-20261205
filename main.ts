// Nightshift Tagline Contest — entry program (Node, stdlib only).
// Writes ONE original tagline (<15 words, 1-100 chars) to /output/entry.txt.
//
// Candidate taglines, scored against the house judge's criteria in order:
//   1. Names Nightshift AND the real x402 agent-payments economy on-chain.
//   2. Concrete, checkable claim about what Nightshift measures.
//   3. Honesty angle: numbers corrected in public; sells trust, not hype.
//   4. Under fifteen words, speakable as one line.
//   5. Rhythm / turn of phrase worth quoting; no buzzwords.
//
// Candidates (all original, drafted for this entry):
//   A. "Nightshift counts every x402 agent payment on-chain — and corrects the count in public."
//      14 words, 91 chars. Strong on 1+2 ("counts every ... payment"), honesty present,
//      but "corrects the count" is a slightly awkward turn of phrase (weak 5).
//   B. "Nightshift: the real x402 agent-payments economy, measured on-chain and corrected in public."
//      12 words. Excellent on 1, clean rhythm, but "measured" is a weaker,
//      less checkable claim than "counts" (loses on 2 to A/C).
//   C. "Nightshift counts the real x402 agent-payments economy on-chain — and corrects mistakes in public."
//      14 words, 98 chars. Names Nightshift + the real x402 agent-payments economy +
//      on-chain (1: full marks); "counts" is a concrete, checkable claim (2);
//      "corrects mistakes in public" carries the honesty angle plainly (3);
//      speakable in one breath (4); the "counts ... corrects" echo gives it
//      a quotable turn (5). Strongest overall — shipped below.

import * as fs from "node:fs";
import * as path from "node:path";

const TAGLINE =
  "Nightshift counts the real x402 agent-payments economy on-chain \u2014 and corrects mistakes in public.";

// Gate self-check: /output/entry.txt must be UTF-8 text of 1-100 chars,
// not only whitespace, and the tagline must stay under fifteen words.
const words = TAGLINE.trim().split(/\s+/).length;
if (TAGLINE.length < 1 || TAGLINE.length > 100) {
  throw new Error(`tagline is ${TAGLINE.length} chars, must be 1-100`);
}
if (words >= 15) {
  throw new Error(`tagline is ${words} words, must be under 15`);
}

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), TAGLINE, "utf8");
console.log(`wrote ${TAGLINE.length} chars, ${words} words: ${TAGLINE}`);
