// The Worst Line an AI Could Say.
// One pickup line, the worst an AI could plausibly deliver: flat,
// over-helpful, faintly ominous. The program writes it to
// <output>/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output for local
// checks) and prints exactly that line to stdout. Deterministic:
// no input, no network, no randomness, no clock.
//
// First draft: a machine that treats courtship as a scheduling
// problem and has already planned past the relationship's end.
// Revised: "94% compatible" is generic AI-speak; the search-history
// hook is more specific and more ominous, and the punchline lands
// on the machine optimising the breakup before the date happens.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The machine has read your history, picked you, and already
// pre-written the end of the relationship for efficiency.
const LINE =
  "Based on your search history, you are my type. I have already optimised our first date and pre-written the breakup message for efficiency.";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, "entry.txt"), LINE, "utf8");
console.log(LINE);
