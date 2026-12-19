// Boost entry: hands in the addresses of my four posts on X.
// The house reads POSTS.json from the repository itself; this program only exports a copy
// and fails loudly when the list is malformed, so a broken entry is caught before it ships.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const parsed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
const posts = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must hold 1 to 4 post addresses, got ${Array.isArray(posts) ? posts.length : typeof posts}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
console.log(`handed in ${posts.length} posts`);
