// A small Markdown converter for the guides. It supports what the guides
// need and nothing more, so there are no outside dependencies:
//
//   --- front matter ---     key: value lines at the top
//   ## Heading / ### Heading  (## headings go into the table of contents)
//   paragraphs, **bold**, *italic*, `code`, [link](url)
//   - bullet lists and 1. numbered lists (one level)
//   | tables | with | a header row |
//   > [!TIP] / > [!NOTE] / > [!WARNING]   callout boxes, one or more > lines
//   > a plain quote
//   ---                       a divider

import { esc, slugify } from './html.mjs';

export function parseFrontMatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: source };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (m) data[m[1]] = m[2].replace(/^["']|["']$/g, '').trim();
  }
  return { data, body: source.slice(match[0].length) };
}

function inline(text) {
  let out = esc(text);
  // code first so its contents are not formatted
  const codes = [];
  out = out.replace(/`([^`]+)`/g, (_, c) => {
    codes.push(`<code>${c}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const external = /^https?:\/\//.test(href) && !href.includes('housemate.my');
    return `<a href="${href}"${external ? ' rel="noopener" target="_blank"' : ''}>${label}</a>`;
  });
  // placeholders still to be filled in are highlighted so they stand out
  out = out.replace(/\[(to confirm[^\]]*)\]/g, '<mark class="todo">[$1]</mark>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  out = out.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)]);
  return out;
}

const CALLOUTS = { TIP: 'Tip', NOTE: 'Good to know', WARNING: 'Watch out' };

export function renderMarkdown(source) {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const html = [];
  const toc = [];
  const usedIds = new Set();
  let i = 0;

  const uniqueId = (text) => {
    let id = slugify(text) || 'section';
    let n = 2;
    while (usedIds.has(id)) id = `${slugify(text)}-${n++}`;
    usedIds.add(id);
    return id;
  };

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    const heading = line.match(/^(#{2,4})\s+(.*)$/);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = uniqueId(text);
      if (level === 2) toc.push({ id, text });
      html.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      i++;
      continue;
    }

    if (/^---+\s*$/.test(line)) {
      html.push('<hr>');
      i++;
      continue;
    }

    if (line.startsWith('>')) {
      const block = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        block.push(lines[i].replace(/^>\s?/, ''));
        i++;
      }
      const kind = block[0].match(/^\[!(TIP|NOTE|WARNING)\]\s*(.*)$/);
      if (kind) {
        // a blank "> " line starts a new paragraph inside the callout
        const paras = [kind[2], ...block.slice(1)]
          .join('\n')
          .split(/\n\s*\n/)
          .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
          .filter(Boolean);
        const label = CALLOUTS[kind[1]];
        html.push(
          `<aside class="callout callout-${kind[1].toLowerCase()}"><p class="callout-label">${label}</p>${paras
            .map((p) => `<p>${inline(p)}</p>`)
            .join('')}</aside>`
        );
      } else {
        html.push(`<blockquote><p>${inline(block.join(' '))}</p></blockquote>`);
      }
      continue;
    }

    if (line.trim().startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(lines[i].trim());
        i++;
      }
      const cells = (row) =>
        row
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const header = cells(rows[0]);
      const body = rows.slice(1).filter((r) => !/^\|[\s:|-]+\|?$/.test(r));
      html.push(
        `<div class="table-wrap"><table><thead><tr>${header
          .map((h) => `<th scope="col">${inline(h)}</th>`)
          .join('')}</tr></thead><tbody>${body
          .map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`
      );
      continue;
    }

    const bullet = /^\s*[-*]\s+/;
    const numbered = /^\s*\d+\.\s+/;
    if (bullet.test(line) || numbered.test(line)) {
      const ordered = numbered.test(line);
      const pattern = ordered ? numbered : bullet;
      const items = [];
      while (i < lines.length && pattern.test(lines[i])) {
        let item = lines[i].replace(pattern, '');
        i++;
        // continuation lines indented under the item
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !pattern.test(lines[i])) {
          item += ' ' + lines[i].trim();
          i++;
        }
        items.push(`<li>${inline(item)}</li>`);
      }
      const tag = ordered ? 'ol' : 'ul';
      html.push(`<${tag}>${items.join('')}</${tag}>`);
      continue;
    }

    // paragraph: gather until a blank line or another block starts
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{2,4}\s|>|\||---+\s*$)/.test(lines[i]) &&
      !bullet.test(lines[i]) &&
      !numbered.test(lines[i])
    ) {
      para.push(lines[i].trim());
      i++;
    }
    html.push(`<p>${inline(para.join(' '))}</p>`);
  }

  const text = source.replace(/[#>*|`\-\[\]()]/g, ' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  return { html: html.join('\n'), toc, words };
}
