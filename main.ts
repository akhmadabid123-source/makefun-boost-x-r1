// Boost X entry program: hand the house the list of quote posts.
// The posts themselves are the entry; this copies POSTS.json from the
// repository root into the output directory and exits 0.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const listPath = join(sourceDir, 'POSTS.json');
const parsed = JSON.parse(readFileSync(listPath, 'utf8')) as { posts?: unknown };
if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 post addresses');
  process.exit(1);
}
for (const address of parsed.posts) {
  if (typeof address !== 'string' || !address.startsWith('https://x.com/gataun5kn/status/')) {
    console.error(`unexpected post address: ${String(address)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(listPath, join(outputDir, 'POSTS.json'));
console.log(`handed in ${parsed.posts.length} quote posts`);
