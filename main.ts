// Boost X entry for 31 December 2026 on make.fun.
// Reads the list of quote post addresses, checks its shape,
// and copies it where the grader expects to find it.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const listPath = join(sourceDir, "POSTS.json");

const parsed: unknown = JSON.parse(readFileSync(listPath, "utf8"));
const posts = (parsed as { posts?: unknown }).posts;

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("POSTS.json needs between one and four posts");
}

const pattern = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
for (const entry of posts) {
  if (typeof entry !== "string" || !pattern.test(entry)) {
    throw new Error("bad post address: " + String(entry));
  }
}

if (new Set(posts).size !== posts.length) {
  throw new Error("POSTS.json lists a post twice");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(listPath, join(outputDir, "POSTS.json"));
console.log("wrote " + posts.length + " posts");
