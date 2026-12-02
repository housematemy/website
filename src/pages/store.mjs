import { site, products, services } from '../../site.config.mjs';
import { esc } from '../lib/html.mjs';
import { whatsappButton } from '../layout.mjs';
import { pageHead, priceText, serverIllustration, faqList, faqJsonLd, ctaStrip } from '../components.mjs';

const server = products.find((p) => p.id === 'home-server');

const buyBox = (p) => {
  const canBuy = p.price != null && p.hitpayLink;
  return `<div class="buy-box">
    <p class="price">${esc(priceText(p, 'Price on request'))}</p>
    ${
      canBuy
        ? `<p class="muted small">Secure checkout by HitPay: online banking (FPX) or card.</p>
    <div class="btn-row"><a class="btn" href="${esc(p.hitpayLink)}" rel="noopener">Buy now</a>${whatsappButton('Ask a question', `Hi Housemate, I have a question about the ${p.name}.`, 'btn btn-ghost')}</div>`
        : `<p class="muted small">Message us to order. We’ll check what you want to connect and confirm the price and delivery.</p>
    <div class="btn-row">${whatsappButton('Order on WhatsApp', `Hi Housemate, I’m interested in the ${p.name}.`)}</div>`
    }
    <p class="small" style="margin:16px 0 0">Ships within ${esc(p.shipsTo)}. Outside Malaysia? <a href="${`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      `Hi Housemate, I’m outside Malaysia and interested in the ${p.name}. I’m based in: `
    )}`}" rel="noopener" target="_blank">Message us first</a> so we can check shipping and support for your country.</p>
  </div>`;
};

const serverFaq = [
  { q: 'Do I need to be technical to use it?', a: ['No. We set it up, build your automations with you and show you how to use the app. You can change things yourself later, or ask us.'] },
  { q: 'Does it need the internet?', a: ['No. Devices and automations run on your local network. Internet is only needed for things that are online by nature, such as remote access or weather updates.'] },
  { q: 'What if the server fails?', a: ['We plan a fallback, so important things like lights and locks can still be controlled directly if the server is offline.'] },
  { q: 'Can it be hacked?', a: ['It runs on the same operating system used by millions of servers. We don’t open ports on your network, and remote access goes through an encrypted tunnel.'] },
  { q: 'Am I locked in to Housemate?', a: ['No. It runs open standards, and you get the admin login. Any capable installer could support it.'] },
];

const integrations = [
  { name: 'Lighting', eg: 'Lights, lamps, LED strips, cove lighting' },
  { name: 'Shades and covers', eg: 'Curtains, blinds, gates' },
  { name: 'Voice assistants', eg: 'Google Assistant, Alexa, Siri' },
  { name: 'Appliance control', eg: 'Switches, aircon, water heaters' },
  { name: 'Wellbeing', eg: 'Robot vacuums, humidifiers, air purifiers' },
  { name: 'Home monitoring', eg: 'CCTV, leak sensors, smoke detectors' },
];

export default () => {
  const bookable = services.filter((s) => s.bookable);
  const specs = server.specs.filter((s) => s.value);

  const storeIndex = {
    path: '/store/',
    title: 'Store',
    description: 'Buy the Housemate Home Server and book home tech visits online.',
    body: `
${pageHead({ title: 'Store', lead: 'Our home server, and visits you can book online.' })}
<section class="section-tight">
  <div class="wrap">
    <a class="card card-link product-hero" href="/store/home-server/">
      <div class="product-visual">${serverIllustration}</div>
      <div>
        <p class="guide-meta">Product</p>
        <h2>${esc(server.name)}</h2>
        <p class="lead">${esc(server.summary)}</p>
        <p class="price" style="font:800 1.5rem var(--font-display)">${esc(priceText(server, 'Price on request'))}</p>
        <span class="more">See details</span>
      </div>
    </a>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Book a visit</h2><p class="lead">Fixed-price visits you can book online. We confirm the time with you on WhatsApp.</p></div>
    <div class="grid grid-2">
      ${bookable
        .map(
          (s) => `<article class="card service"><h3>${esc(s.name)}</h3><p>${esc(s.summary)}</p><p class="price">${esc(priceText(s))}</p>${
            s.priceNote ? `<p class="price-note">${esc(s.priceNote)}</p>` : ''
          }<div class="btn-row"><a class="btn btn-small" href="/book/?service=${s.id}">Book this</a></div></article>`
        )
        .join('')}
    </div>
    <p style="margin-top:20px">Need something bigger? <a href="/services/">See all services</a>.</p>
  </div>
</section>`,
  };

  const productJsonLd =
    server.price != null
      ? {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: server.name,
          description: server.summary,
          brand: { '@type': 'Brand', name: site.name },
          offers: {
            '@type': 'Offer',
            price: String(server.price),
            priceCurrency: 'MYR',
            availability: 'https://schema.org/InStock',
            url: `${site.url}/store/home-server/`,
          },
        }
      : null;

  const serverPage = {
    path: '/store/home-server/',
    title: server.name,
    description: server.summary,
    jsonLd: [faqJsonLd(serverFaq), productJsonLd].filter(Boolean),
    body: `
<section class="page-head">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/store/">Store</a> / ${esc(server.name)}</nav>
    <div class="product-hero">
      <div class="product-visual">${serverIllustration}</div>
      <div>
        <h1 style="font-size:clamp(2rem,4.6vw,3rem)">${esc(server.name)}</h1>
        <p class="lead">${esc(server.summary)}</p>
        ${buyBox(server)}
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>What it does</h2><p class="lead">The home server is the brain of your home. It runs your automations, touch panels and app controls, all inside your own network.</p></div>
    <div class="grid grid-3">
      <div class="card"><h3>Connects everything</h3><p>It talks to devices that speak different languages: WiFi, Zigbee, Thread, Matter and Bluetooth.</p></div>
      <div class="card"><h3>Works without internet</h3><p>Commands happen in your home, so they’re fast, don’t use your internet bandwidth, and keep working during outages.</p></div>
      <div class="card"><h3>Any brand</h3><p>We have brands we like, but we don’t force them on you. If it can be integrated, we’ll connect it.</p></div>
      <div class="card"><h3>Keeps working if a brand quits</h3><p>Devices controlled locally don’t stop working when a manufacturer’s cloud goes down or drops support.</p></div>
      <div class="card"><h3>Open standards</h3><p>Open software and hardware, so you never have to rely on us alone.</p></div>
      <div class="card"><h3>Private by design</h3><p>No ports opened on your network. Remote access, if you want it, goes through an encrypted tunnel.</p></div>
    </div>
  </div>
</section>

<section class="section section-alt" id="integrations">
  <div class="wrap">
    <div class="section-head"><h2>What you can connect</h2><p class="lead">Integrations let the server talk to the things in your home. These are the most common.</p></div>
    <div class="grid grid-3">
      ${integrations.map((i) => `<div class="card"><h3>${esc(i.name)}</h3><p class="muted">${esc(i.eg)}</p></div>`).join('')}
    </div>
  </div>
</section>

${
  specs.length
    ? `<section class="section">
  <div class="wrap narrow">
    <h2>Specifications</h2>
    <table class="spec-table"><tbody>${specs.map((s) => `<tr><th scope="row">${esc(s.label)}</th><td>${esc(s.value)}</td></tr>`).join('')}</tbody></table>
  </div>
</section>`
    : ''
}

<section class="section${specs.length ? ' section-alt' : ''}">
  <div class="wrap narrow">
    <h2>Questions</h2>
    ${faqList(serverFaq)}
  </div>
</section>

${ctaStrip({ title: 'Not sure it fits your home?', text: 'Send us a list of what you’d like to connect. We’ll tell you what works before you buy anything.' })}
`,
  };

  return [storeIndex, serverPage];
};
