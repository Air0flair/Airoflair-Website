/** Submit changed public URLs after a successful deployment. Requires Node 18+ and network access.
 * Example: node scripts/submit-indexnow.mjs / /inspect /connect
 * Run without arguments to notify IndexNow about all public marketing pages.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const base = 'https://airoflair.com';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');
const files = readdirSync(publicDir).filter(name => /^[a-f0-9]{32}\.txt$/.test(name));
if (files.length !== 1) {
  console.error('Expected one 32-character IndexNow verification key file in public/');
  process.exit(1);
}
const key = files[0].slice(0, -4);
if (readFileSync(join(publicDir, files[0]), 'utf8').trim() !== key) {
  console.error('The public IndexNow key file does not match its filename.');
  process.exit(1);
}
const allowed = ['/', '/inspect', '/connect', '/digital-products', '/pricing', '/contact', '/privacy-policy', '/terms-of-service'];
const paths = process.argv.slice(2).length ? process.argv.slice(2) : allowed;
if (paths.some(path => !allowed.includes(path))) {
  console.error(`Only published marketing paths are allowed: ${allowed.join(', ')}`);
  process.exit(1);
}
const urlList = [...new Set(paths)].map(path => path === '/' ? `${base}/` : `${base}${path}`);
try {
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({host: 'airoflair.com', key, keyLocation: `${base}/${key}.txt`, urlList}),
  });
  if (response.status === 200 || response.status === 202) {
    console.log(`IndexNow accepted ${urlList.length} URL notification(s): HTTP ${response.status}`);
  } else {
    console.error(`IndexNow returned HTTP ${response.status}: ${(await response.text()).slice(0, 300)}`);
    process.exitCode = 1;
  }
} catch (error) {
  console.error('IndexNow could not be contacted:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
