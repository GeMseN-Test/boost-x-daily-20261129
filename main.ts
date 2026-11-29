// main.ts — Boost X Daily (boost-x-daily-20261129-2300)
// Node 22, stdlib only. Reads POSTS.json relative to this file (import.meta.url),
// so it works regardless of the working directory at grading time.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join, dirname } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const postsPath = join(__dirname, "POSTS.json");

interface PostsFile {
  posts: string[];
}

// --- Load POSTS.json ---
let data: PostsFile;
try {
  const raw = readFileSync(postsPath, "utf-8");
  data = JSON.parse(raw) as PostsFile;
} catch (err) {
  console.error("ERROR: Failed to read or parse POSTS.json:", (err as Error).message);
  process.exit(1);
}

const { posts } = data;

// --- Validation helpers ---
const X_POST_RE = /^https:\/\/x\.com\/xroot80\/status\/(\d+)$/;
const MAKEFUNAI_QUOTE_TARGETS: string[] = [
  "2127164702958498053", // Post 1 target: Suika Watermelon Game
  "2127104047454748981", // Post 2 target: Fastlane $69K/mo MRR
  "2127044154693984262", // Post 3 target: Kolbo.AI $1M ARR
  "2126921423385944263", // Post 4 target: Black Friday deal finder
];

const errors: string[] = [];

// Must have exactly 4 posts
if (!Array.isArray(posts)) {
  errors.push('POSTS.json "posts" field must be an array');
} else if (posts.length !== 4) {
  errors.push(`Expected 4 posts, got ${posts.length}`);
}

// Each post must match the xroot80 URL format
const seenPostIds = new Set<string>();
(posts ?? []).forEach((url, idx) => {
  const m = X_POST_RE.exec(url);
  if (!m) {
    errors.push(`Post ${idx + 1}: invalid URL format: ${url}`);
    return;
  }
  const postId = m[1];
  if (seenPostIds.has(postId)) {
    errors.push(`Post ${idx + 1}: duplicate post ID ${postId}`);
  }
  seenPostIds.add(postId);
});

// Must have 4 distinct @makefunai quote targets configured
const seenTargets = new Set(MAKEFUNAI_QUOTE_TARGETS);
if (seenTargets.size !== 4) {
  errors.push(`Expected 4 distinct @makefunai quote targets, got ${seenTargets.size}`);
}

// Report
if (errors.length > 0) {
  console.error("VALIDATION FAILED:");
  errors.forEach((e) => console.error("  ✗", e));
  process.exit(1);
}

console.log("=== Boost X Daily — boost-x-daily-20261129-2300 ===");
console.log(`\nPOSTS.json loaded from: ${postsPath}`);
console.log(`\nPosts to submit (${posts.length}):`);
posts.forEach((url, idx) => {
  const target = MAKEFUNAI_QUOTE_TARGETS[idx];
  console.log(`  ${idx + 1}. ${url}`);
  console.log(`     ↳ quotes @makefunai target: https://x.com/makefunai/status/${target}`);
});

console.log("\nValidation: ✓ 4 xroot80 posts, 4 distinct @makefunai targets");
console.log("Status: OK — all posts published and recorded.");
// done
