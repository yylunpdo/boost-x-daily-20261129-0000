// Boost-X entry (Node 22+, standard library only).
// The entry is the posts themselves: up to 4 posts of our own on X, each quoting
// or directly replying to a different one of make.fun's newest posts (@makefunai),
// all from one public account, each carrying make.fun / @makefunai and one of our
// play codes. POSTS.json names them; the house reads their reposts, quotes and
// likes from X and scores 2 points per repost or quote, 1 point per like.
// This program only copies POSTS.json from the repository root to the output
// directory, where the gate reads it. Nothing scored is computed here.
//
// Local run: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, 'POSTS.json');
const target = join(outputDir, 'POSTS.json');

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`could not copy POSTS.json from ${source}: ${(error as Error).message}`);
  process.exit(1);
}

// Fail loudly on a malformed list instead of handing the gate garbage:
// POSTS.json must parse as JSON with a "posts" array of post addresses.
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(target, 'utf8'));
} catch (error) {
  console.error(`POSTS.json is not valid JSON: ${(error as Error).message}`);
  process.exit(1);
}
if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  console.error('POSTS.json must be an object with a "posts" array');
  process.exit(1);
}
