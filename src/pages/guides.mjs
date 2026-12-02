import { site } from '../../site.config.mjs';
import { esc, formatDate } from '../lib/html.mjs';
import { whatsappButton } from '../layout.mjs';
import { pageHead } from '../components.mjs';
import { loadGuides } from '../guides.mjs';

const card = (g) => `<a class="card card-link guide-card" href="/guides/${g.slug}/">
  <p class="guide-meta">${esc(g.category || 'Guide')} · ${g.minutes} min read</p>
  <h2>${esc(g.title)}</h2>
  <p class="muted">${esc(g.description)}</p>
  <span class="more">Read the guide</span>
</a>`;

export default async ({ root }) => {
  const guides = await loadGuides(root);

  const index = {
    path: '/guides/',
    title: 'Guides',
    description: 'Plain-language guides to WiFi, CCTV, networking and smart homes in Malaysia, from the Housemate team.',
    body: `
${pageHead({ title: 'Guides', lead: 'Plain answers to the home tech questions we hear on every job. Fix it yourself, or call us if you’d rather not.' })}
<section class="section-tight" style="padding-bottom:72px">
  <div class="wrap"><div class="guide-list">${guides.map(card).join('')}</div></div>
</section>`,
  };

  const articles = guides.map((g) => {
    const others = guides.filter((o) => o.slug !== g.slug).slice(0, 2);
    return {
      path: `/guides/${g.slug}/`,
      title: g.title,
      description: g.description,
      ogType: 'article',
      updated: g.updated,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: g.title,
        description: g.description,
        datePublished: g.published,
        dateModified: g.updated,
        author: { '@type': 'Organization', name: site.name, url: site.url },
        publisher: { '@type': 'Organization', name: site.legalName },
        mainEntityOfPage: `${site.url}/guides/${g.slug}/`,
      },
      body: `
<section class="page-head">
  <div class="wrap narrow">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/guides/">Guides</a></nav>
    <h1 style="font-size:clamp(2rem,4.8vw,3.1rem);max-width:none">${esc(g.title)}</h1>
    <p class="lead">${esc(g.description)}</p>
    <p class="guide-meta">By the Housemate team · Updated <time datetime="${g.updated}">${formatDate(g.updated)}</time> · ${g.minutes} min read</p>
  </div>
</section>
<div class="wrap article-layout">
  ${
    g.toc.length > 2
      ? `<nav class="toc" aria-label="In this guide"><div class="toc-inner"><p class="toc-title">In this guide</p><ol>${g.toc
          .map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`)
          .join('')}</ol></div></nav>`
      : '<div></div>'
  }
  <article class="prose">
    ${g.html}
    <aside class="article-cta">
      <h2>Rather have us sort it?</h2>
      <p>Tell us your area and what’s going on. We’ll tell you what we’d do and what it costs before we start.</p>
      <div class="btn-row"><a class="btn" href="/book/">Book a visit</a>${whatsappButton('WhatsApp us', `Hi Housemate, I just read your guide "${g.title}" and need some help.`, 'btn btn-ghost')}</div>
    </aside>
    ${
      others.length
        ? `<h2 style="font-size:1.4rem">More guides</h2><div class="guide-list">${others
            .map(
              (o) => `<a class="card card-link" href="/guides/${o.slug}/"><p class="guide-meta">${o.minutes} min read</p><h3>${esc(o.title)}</h3></a>`
            )
            .join('')}</div>`
        : ''
    }
  </article>
</div>`,
    };
  });

  return [index, ...articles];
};
