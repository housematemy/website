import { site, nav } from '../site.config.mjs';
import { esc, waLink } from './lib/html.mjs';

export const logoMark = (size = 28) =>
  `<svg class="logo-mark" width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true"><rect x="2.5" y="2.5" width="27" height="27" fill="none" stroke="#FF8C00" stroke-width="5"/><rect x="10" y="10" width="12" height="12" fill="none" stroke="#FFAC00" stroke-width="4"/></svg>`;

const icon = {
  whatsapp:
    '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
};

export const whatsappButton = (label = 'WhatsApp us', text = 'Hi Housemate, I’d like some help with my home tech.', cls = 'btn') =>
  `<a class="${cls}" href="${waLink(site.whatsapp, text)}" rel="noopener" target="_blank">${icon.whatsapp}<span>${esc(label)}</span></a>`;

function header(currentPath) {
  const links = nav
    .map((item) => {
      const active = currentPath.startsWith(item.href);
      return `<li><a href="${item.href}"${active ? ' aria-current="page"' : ''}>${esc(item.label)}</a></li>`;
    })
    .join('');
  return `<header class="site-header">
  <div class="wrap header-inner">
    <a class="logo" href="/" aria-label="Housemate home">${logoMark()}<span class="logo-word">Housemate</span></a>
    <nav class="site-nav" aria-label="Main">
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="nav-list">Menu</button>
      <ul id="nav-list" class="nav-list">${links}<li class="nav-cta"><a class="btn btn-small" href="/book/">Book a visit</a></li></ul>
    </nav>
  </div>
</header>`;
}

function footer() {
  const social = site.social.map((s) => `<li><a href="${s.url}" rel="noopener" target="_blank">${esc(s.name)}</a></li>`).join('');
  const hours = site.hours.map((h) => `<li>${esc(h.days)}: ${esc(h.time)}</li>`).join('');
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="logo" href="/">${logoMark(24)}<span class="logo-word">Housemate</span></a>
      <p>${esc(site.tagline)}. WiFi, CCTV, networking and smart homes, sorted properly the first time.</p>
      ${whatsappButton('WhatsApp us', undefined, 'btn btn-small')}
    </div>
    <div>
      <h2 class="footer-title">Explore</h2>
      <ul>
        <li><a href="/services/">Services</a></li>
        <li><a href="/store/">Store</a></li>
        <li><a href="/book/">Book a visit</a></li>
        <li><a href="/guides/">Guides</a></li>
        <li><a href="/help/">Help and FAQ</a></li>
        <li><a href="/about/">About us</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer-title">Get in touch</h2>
      <ul>
        <li><a href="tel:${site.phoneE164}">${esc(site.phoneDisplay)}</a></li>
        <li><a href="mailto:${site.email}">${esc(site.email)}</a></li>
        ${hours}
      </ul>
    </div>
    <div>
      <h2 class="footer-title">Follow us</h2>
      <ul>${social}</ul>
    </div>
  </div>
  <div class="wrap footer-legal">
    <p>© ${year} ${esc(site.legalName)} (${esc(site.registration)})${site.address ? `, ${esc(site.address)}` : ''}</p>
    <ul>
      <li><a href="/privacy-policy/">Privacy policy</a></li>
      <li><a href="/terms-of-service/">Terms of service</a></li>
      <li><a href="/shipping-and-returns/">Shipping and returns</a></li>
      <li><a href="/warranty/">Warranty</a></li>
    </ul>
  </div>
</footer>`;
}

const orgJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}/assets/images/logo.png`,
  email: site.email,
  telephone: site.phoneE164,
  areaServed: 'Greater Kuala Lumpur, Malaysia',
  sameAs: site.social.map((s) => s.url),
});

export function layout(page) {
  const title = page.path === '/' ? `${site.name}: ${site.tagline}` : `${page.title} | ${site.name}`;
  const description = page.description || site.description;
  const canonical = `${site.url}${page.path}`;
  const jsonLd = [orgJsonLd(), ...(page.jsonLd ? [].concat(page.jsonLd) : [])]
    .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`)
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en-MY">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
${page.noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(page.title || site.name)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:locale" content="en_MY">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#FF8C00">
<script>document.documentElement.classList.add("js")</script>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,800&family=Source+Sans+3:ital,wght@0,400;0,600;1,400&display=swap">
<link rel="stylesheet" href="/assets/site.css?v=${page.buildId}">
${jsonLd}
</head>
<body class="${page.bodyClass || ''}">
<a class="skip-link" href="#main">Skip to content</a>
${header(page.path)}
<main id="main">
${page.body}
</main>
${footer()}
<script src="/assets/site.js?v=${page.buildId}" defer></script>
</body>
</html>
`;
}
