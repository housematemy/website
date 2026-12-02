import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseFrontMatter, renderMarkdown } from '../lib/markdown.mjs';
import { esc, formatDate } from '../lib/html.mjs';

// Policy pages from src/content/legal. Any "[to confirm: ...]" left in a page
// is listed as a warning during the build so it can't be missed.
export default async ({ root }) => {
  const dir = join(root, 'src/content/legal');
  const files = (await readdir(dir)).filter((f) => f.endsWith('.md'));
  const pages = [];
  for (const file of files) {
    const { data, body } = parseFrontMatter(await readFile(join(dir, file), 'utf8'));
    const open = body.match(/\[to confirm[^\]]*\]/g) || [];
    if (open.length) console.warn(`  ! ${file}: ${open.length} detail(s) still marked [to confirm]`);
    const { html } = renderMarkdown(body);
    pages.push({
      path: `/${file.replace(/\.md$/, '')}/`,
      title: data.title,
      description: data.description,
      updated: data.updated,
      body: `
<section class="page-head"><div class="wrap narrow"><h1>${esc(data.title)}</h1><p class="guide-meta">Last updated <time datetime="${data.updated}">${formatDate(data.updated)}</time></p></div></section>
<div class="wrap narrow legal prose">${html}</div>`,
    });
  }
  return pages;
};
