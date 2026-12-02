// Builds the site into dist/ with no outside dependencies.
// Run: node build.mjs
import { readdir, mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { layout } from './src/layout.mjs';
import { site } from './site.config.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');

export async function build({ quiet = false } = {}) {
  const started = Date.now();
  const buildId = started.toString(36);
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  await cp(join(root, 'public'), out, { recursive: true });

  // Each file in src/pages exports a function returning one page or a list.
  // Cache-bust imports so the dev server picks up edits.
  const pageFiles = (await readdir(join(root, 'src/pages'))).filter((f) => f.endsWith('.mjs')).sort();
  const pages = [];
  for (const file of pageFiles) {
    const mod = await import(`${pathToFileURL(join(root, 'src/pages', file)).href}?t=${started}`);
    const result = await mod.default({ root });
    pages.push(...[].concat(result));
  }

  const seen = new Set();
  for (const page of pages) {
    if (seen.has(page.path)) throw new Error(`Two pages use the path ${page.path}`);
    seen.add(page.path);
    const html = layout({ ...page, buildId });
    const file = page.path === '/404/' ? join(out, '404.html') : join(out, page.path, 'index.html');
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }

  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .filter((p) => !p.noindex && p.path !== '/404/')
    .map((p) => `  <url><loc>${site.url}${p.path}</loc><lastmod>${p.updated || today}</lastmod></url>`)
    .join('\n');
  await writeFile(
    join(out, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  );
  await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

  if (!quiet) console.log(`Built ${pages.length} pages into dist/ in ${Date.now() - started}ms`);
  return pages;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  build().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
