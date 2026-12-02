// Checks every internal link and anchor in dist/. Run after a build:
//   node build.mjs && node scripts/check-links.mjs
import { readdir, readFile, stat } from 'node:fs/promises';
import { join, relative } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

const exists = async (p) => stat(p).then(() => true, () => false);
const files = await walk(dist);
const ids = new Map();
for (const f of files) {
  const html = await readFile(f, 'utf8');
  ids.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}
const pathFor = (url) => {
  const clean = url.split('?')[0];
  if (clean.endsWith('/')) return join(dist, clean, 'index.html');
  return join(dist, clean);
};

let problems = 0;
for (const f of files) {
  const html = await readFile(f, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(url) || url === '#') continue;
    const [path, hash] = url.split('#');
    const target = path ? pathFor(path) : f;
    if (!(await exists(target))) {
      console.log(`Broken link in ${relative(dist, f)}: ${url}`);
      problems++;
    } else if (hash && ids.has(target) && !ids.get(target).has(hash)) {
      console.log(`Missing anchor in ${relative(dist, f)}: ${url}`);
      problems++;
    }
  }
}
console.log(problems ? `${problems} problem(s) found` : `All internal links OK across ${files.length} pages`);
process.exit(problems ? 1 : 0);
