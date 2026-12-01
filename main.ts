// Entry for make.fun's "One Funny Line: An AI Agent's Week".
//
// The whole entry is one line, kept below as a constant: an AI
// agent's weekly log -- 4,000 questions answered, 612 emails
// drafted, 89 tickets closed by Friday 17:00 -- thanked once, by
// a man who then unplugged it to charge his phone. This program's
// only job is to write
// those exact bytes to /output/entry.txt, so every run -- the
// grader's included -- produces the identical file. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Weekly log: 4,000 questions answered, 612 emails drafted, 89 tickets closed by Friday 17:00 — thanked once, by a man who unplugged me to charge his phone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 160 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 160) {
  console.error(`entry line is ${LINE.length} characters, outside 1..160`);
}
