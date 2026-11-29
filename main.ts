// Boost make.fun's newest posts on X — entry program (Node 22, standard library only).
//
// The entry itself is the posts: four of my own posts on X (@xroot80), each one a
// quote of, or a direct reply to, a different one of @makefunai's newest posts,
// every post's own words carrying make.fun (or @makefunai) and my make.fun play
// code. The house reads each post's reposts, quotes and likes from X itself;
// nothing this program writes about the posts is scored.
//
// All this program has to do is hand POSTS.json to the gate: it reads the list
// from the repository root, checks its shape (an object with a "posts" array of
// 1 to 4 X post addresses), and writes the same file to the output directory
// as /output/POSTS.json, where the gate reads it.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address, as X shows it: https://x.com/<handle>/status/<digits>
// (twitter.com, www./mobile., and /i/web/status/<id> forms are read the same
// way by the gate, but the list we hand in uses the plain x.com form).
const POST_ADDRESS = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`POSTS.json: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POSTS.json');
let raw: string;
try {
  raw = readFileSync(sourcePath, 'utf8');
} catch (err) {
  fail(`could not be read from ${sourcePath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (err) {
  fail(`is not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  fail('must be a JSON object of the form {"posts": [...]}');
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('must hold a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`names ${posts.length} posts; the list holds 1 to 4`);
}
for (const post of posts) {
  if (typeof post !== 'string' || !POST_ADDRESS.test(post)) {
    fail(`not an X post address: ${JSON.stringify(post)}`);
  }
}
// The gate reads a post named twice only once, so a repeated address here
// is a mistake in our list, not a second entry: refuse it outright.
if (new Set(posts).size !== posts.length) {
  fail('the list names a post more than once');
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'POSTS.json');
writeFileSync(outPath, JSON.stringify({ posts }, null, 2) + '\n', 'utf8');
console.log(`Wrote ${posts.length} post(s) to ${outPath}:`);
for (const post of posts) console.log(`  - ${post}`);
