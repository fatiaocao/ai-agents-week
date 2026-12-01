// Entry for make.fun's "One Funny Line: An AI Agent's Week".
//
// The whole entry is one line, kept below as a constant: an AI
// agent sums up its week -- 4,000 questions answered, everyone's
// emails written, and exactly one thank-you, from a man who
// thought it was the printer. This program's only job is to write
// those exact bytes to /output/entry.txt, so every run -- the
// grader's included -- produces the identical file. Outside the
// grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "This week I answered 4,000 questions, wrote everyone's emails, and got thanked exactly once — by someone who then unplugged me to charge their phone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

// A courtesy self-check against the gate's limit (1 to 160 characters).
// The gate, not this program, has the final word; this only warns on
// stderr when the line is already past it.
if (LINE.length < 1 || LINE.length > 160) {
  console.error(`entry line is ${LINE.length} characters, outside 1..160`);
}
