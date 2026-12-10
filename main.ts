// Boost X Daily 20261209-2000 — entry program.
//
// What this entry is: four posts of mine on X, each one quoting a different
// fresh post by @makefunai, all from the single public account @ALCrypto22.
// Every quoted post is liked by that same account first, and every one of my
// posts carries "make.fun" (or the @makefunai tag) plus one of my four play
// codes for this bounty. The score comes from the reposts, quotes and likes
// those four posts draw on X — 2 points per repost or quote, 1 per like —
// read by make.fun through FxTwitter after the deadline.
//
// What this program does: nothing about scoring at all. It simply takes the
// list of my four post addresses, POSTS.json at the repository root, and
// writes an exact copy of it into the output directory the grader hands it
// (MAKEFUN_OUTPUT_DIR, default /output). The copy is byte-for-byte: the file
// is read as raw bytes and written back unchanged, never re-serialised.
// The grader runs it twice and checks both runs exit 0 and produce
// identical bytes, so the program is kept deliberately boring: standard library only, no network, no clock, no
// reading outside the repository. The house reads POSTS.json from the repo
// itself; this copy is only a determinism check.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// In the grader's container these point at /bot and /output; locally they
// are overridden so the same command works from the repo root.
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

let bytes: Buffer;
try {
  bytes = readFileSync(source);
} catch (err) {
  console.error(`could not read POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, bytes);
} catch (err) {
  console.error(`could not write POSTS.json to ${outputDir}: ${(err as Error).message}`);
  process.exit(1);
}
