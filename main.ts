// u-cukimbekk-best-excuse-wins-ff0b70e9 entry (Node 22, standard library only).
//
// The funniest excuse for missing a deadline, in a single sentence. This
// program writes that line, and nothing else, to /output/entry.txt, where
// the house judge reads it.
//
// The gate: 1 to 140 characters, one line, not only whitespace.
//
// Draft 1 (CHOSEN): the deadline itself becomes a negotiating partner and
// the excuse turns on a word — a "suggestion" — which is exactly the kind
// of line you could say out loud with a straight face.
//   "My deadline and I had a long talk, and we agreed it was more of a
//   suggestion than a commitment."
//
// Draft 2 (the laptop, the cat, and me):
//   "The deadline moved because my laptop updated, my cat sat on the
//   keyboard, and honestly, so did I."
//
// Draft 3 (the postman):
//   "I missed the deadline the way the postman misses my doorbell:
//   technically present, spiritually elsewhere."
//
// Draft 4 (the vibe):
//   "My calendar and I agreed the deadline was more of a vibe than a
//   date."
//
// Draft 5 (the deadline's feelings):
//   "The deadline is fine, it just needed a little more time to become a
//   deadline."
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen): a long talk with the deadline ends in a downgrade —
// from commitment to suggestion — which is funny because it is exactly
// how missed deadlines get talked about. Verified by running it:
// entry.txt holds exactly this line, 95 code points, one line, inside the
// 140-character gate. No personal details anywhere in this file.
const LINE =
  "My deadline and I had a long talk, and we agreed it was more of a suggestion than a commitment.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 140 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 140 || LINE.includes('\n') || LINE.includes('\r') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
// Confirm on stdout so a run's log shows the entry was verified.
console.log(`wrote entry.txt: ${codePoints} code points`);
