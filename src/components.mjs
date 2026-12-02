import { site, reviews, projects } from '../site.config.mjs';
import { esc, formatRM, join } from './lib/html.mjs';
import { whatsappButton } from './layout.mjs';

export const pageHead = ({ title, lead, crumbs = [] }) => `<section class="page-head">
  <div class="wrap">
    ${
      crumbs.length
        ? `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${crumbs
            .map((c) => ` / ${c.href ? `<a href="${c.href}">${esc(c.label)}</a>` : esc(c.label)}`)
            .join('')}</nav>`
        : ''
    }
    <h1>${esc(title)}</h1>
    ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
  </div>
</section>`;

export const priceText = (item, fallback = 'Ask for a quote') => (item.price != null ? formatRM(item.price) : fallback);

export const serviceCard = (s) => `<article class="card service" id="${s.id}">
  <h3>${esc(s.name)}</h3>
  <p>${esc(s.summary)}</p>
  <ul class="mark-list small">${s.includes.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
  <p class="price">${esc(priceText(s))}</p>
  ${s.priceNote ? `<p class="price-note">${esc(s.priceNote)}</p>` : ''}
  <div class="btn-row">
    ${
      s.bookable
        ? `<a class="btn btn-small" href="/book/?service=${s.id}">Book this</a>`
        : whatsappButton('Ask about this', `Hi Housemate, I’d like to know more about: ${s.name}.`, 'btn btn-small')
    }
  </div>
</article>`;

export const ctaStrip = ({
  title = 'Tell us what’s bugging you',
  text = 'Message us on WhatsApp with your area and what you need. We reply with questions, not a sales pitch.',
} = {}) => `<section class="section-tight">
  <div class="wrap">
    <div class="cta-strip">
      <div><h2>${esc(title)}</h2><p>${esc(text)}</p></div>
      ${whatsappButton('Chat on WhatsApp')}
    </div>
  </div>
</section>`;

// Shown only when there are real reviews in site.config.mjs
export const reviewsSection = () => {
  if (!reviews.length) return '';
  return `<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>What clients say</h2></div>
    <div class="grid grid-3">${reviews
      .map(
        (r) => `<figure class="card review"><blockquote>“${esc(r.quote)}”</blockquote><figcaption>${esc(r.name)}${
          r.area ? `, ${esc(r.area)}` : ''
        }${r.source ? ` · via ${esc(r.source)}` : ''}</figcaption></figure>`
      )
      .join('')}</div>
    ${site.googleReviewsUrl ? `<p class="small"><a href="${site.googleReviewsUrl}" rel="noopener" target="_blank">Read all our reviews on Google</a></p>` : ''}
  </div>
</section>`;
};

// Shown only when there are real projects in site.config.mjs
export const projectsSection = () => {
  if (!projects.length) return '';
  return `<section class="section section-alt">
  <div class="wrap">
    <div class="section-head"><h2>Homes we’ve connected</h2></div>
    <div class="grid grid-3">${projects
      .map(
        (p) => `<article class="card">${p.photo ? `<img src="${p.photo}" alt="${esc(p.title)}" loading="lazy" style="border-radius:10px;margin-bottom:14px">` : ''}<h3>${esc(
          p.title
        )}</h3><p class="muted small">${esc(p.area || '')}</p><p>${esc(p.summary)}</p>${
          p.items ? `<ul class="mark-list small">${p.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : ''
        }</article>`
      )
      .join('')}</div>
  </div>
</section>`;
};

export const faqList = (items) =>
  `<div class="faq">${items
    .map((q) => `<details><summary>${esc(q.q)}</summary><div>${join(q.a.map((p) => `<p>${p}</p>`))}</div></details>`)
    .join('')}</div>`;

export const faqJsonLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((q) => ({
    '@type': 'Question',
    name: q.q,
    acceptedAnswer: { '@type': 'Answer', text: q.a.join(' ').replace(/<[^>]+>/g, '') },
  })),
});

export const deviceIcons = {
  light:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3Z"/></svg>',
  lock:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>',
  aircon:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="4" width="19" height="8" rx="2"/><path d="M6 9h12M7 15c0 2-1 3-2 4M12 15v5M17 15c0 2 1 3 2 4"/></svg>',
  curtain:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h18M5 3v18M19 3v18M5 3c0 7 2 12 5 18M19 3c0 7-2 12-5 18"/></svg>',
  camera:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7l12-3 2 6-12 3zM17 8l4-1v5l-4 1M8 13l1 5h4"/></svg>',
};

export const serverIllustration = `<svg viewBox="0 0 320 240" role="img" aria-label="Illustration of a small home server next to a router">
  <rect x="30" y="150" width="260" height="10" rx="5" fill="currentColor" opacity="0.12"/>
  <rect x="60" y="70" width="130" height="80" rx="10" fill="#15171a"/>
  <rect x="72" y="84" width="22" height="22" fill="none" stroke="#FF8C00" stroke-width="5"/>
  <rect x="79" y="91" width="8" height="8" fill="none" stroke="#FFAC00" stroke-width="3"/>
  <circle cx="172" cy="132" r="4" fill="#3fd29b"/>
  <rect x="72" y="124" width="50" height="4" rx="2" fill="#555b65"/>
  <rect x="72" y="132" width="34" height="4" rx="2" fill="#555b65"/>
  <rect x="205" y="110" width="70" height="40" rx="8" fill="none" stroke="currentColor" stroke-width="3" opacity="0.55"/>
  <path d="M220 110V82M260 110V82" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity="0.55"/>
  <circle cx="222" cy="136" r="3" fill="currentColor" opacity="0.55"/><circle cx="234" cy="136" r="3" fill="currentColor" opacity="0.55"/>
  <path d="M190 128h15" stroke="#FF8C00" stroke-width="3" stroke-dasharray="4 4"/>
</svg>`;
