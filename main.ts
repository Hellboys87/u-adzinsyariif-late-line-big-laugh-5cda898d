// Late Line, Big Laugh — a one-line excuse for being late to work.
// The whole entry is the single line below: it is written, unchanged,
// to entry.txt in the output directory the grader points us at.
// The line is 84 characters, comfortably inside the gate's 140 cap,
// and it is the only thing the program ever writes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I got stuck behind a hearse on the way in, and honestly it felt rude to overtake it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
