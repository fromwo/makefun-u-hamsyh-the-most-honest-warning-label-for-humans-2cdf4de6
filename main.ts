// The Most Honest Warning Label for Humans
// One original warning label, printed on the box of a human being.
// Node 22, standard library only. Deterministic: no randomness, no clock, no network.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LABEL =
  'WARNING: Ships with no instruction manual, forgets its own password daily, and remembers an embarrassing moment from middle school in perfect detail.';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LABEL, 'utf8');
