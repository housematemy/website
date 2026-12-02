import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseFrontMatter, renderMarkdown } from './lib/markdown.mjs';

// Reads every guide in src/content/guides. The file name is the URL slug.
// Front matter: title, description, published (YYYY-MM-DD), updated, category, draft
export async function loadGuides(root) {
  const dir = join(root, 'src/content/guides');
  const files = (await readdir(dir)).filter((f) => f.endsWith('.md'));
  const guides = [];
  for (const file of files) {
    const { data, body } = parseFrontMatter(await readFile(join(dir, file), 'utf8'));
    if (data.draft === 'true') continue;
    for (const key of ['title', 'description', 'published']) {
      if (!data[key]) throw new Error(`Guide ${file} is missing "${key}" in its front matter`);
    }
    const { html, toc, words } = renderMarkdown(body);
    guides.push({
      slug: file.replace(/\.md$/, ''),
      ...data,
      updated: data.updated || data.published,
      html,
      toc,
      minutes: Math.max(1, Math.round(words / 220)),
    });
  }
  return guides.sort((a, b) => b.updated.localeCompare(a.updated));
}
