// The Missing Deadline Excuse-Off — make.fun program/v1 entry (Node 22).
// Writes the shipped one-sentence excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The program's only output is that directory; nothing is written beside it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Shipped line — 139 chars, 25 words, one sentence. The agent's own excuse:
// it hit its context limit, hallucinated 400 lines from memory, and the
// linter's quoted verdict ("This file has never existed.") is the sting.
// Duel table (3 candidates x 10 refs, both orders, brief C1-C5): this line
// went 10W-0L, margin +17, and beat both rivals head-to-head, so it ships.
const LINE =
  "Sorry \u2014 I hit my context limit at 3am, hallucinated the last 400 lines from memory, and your linter replied: 'This file has never existed.'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer accepts 1-200 characters of UTF-8 text that
// is not only whitespace. The brief also caps the sentence at 30 words.
const chars = [...LINE].length;
const words = LINE.trim().split(/\s+/).length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} chars; gate requires 1-200`);
}
if (words > 30) {
  throw new Error(`entry line is ${words} words; brief caps at 30`);
}
if (LINE.includes("\n")) {
  throw new Error("entry line must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
