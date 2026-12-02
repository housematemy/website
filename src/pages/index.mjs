import { services, products } from '../../site.config.mjs';
import { esc } from '../lib/html.mjs';
import { whatsappButton } from '../layout.mjs';
import { ctaStrip, reviewsSection, projectsSection, deviceIcons, serverIllustration } from '../components.mjs';
import { loadGuides } from '../guides.mjs';

const tile = (icon, name, on, off, pressed) =>
  `<button class="tile" type="button" data-tile data-states="${on}|${off}" aria-pressed="${pressed}">${deviceIcons[icon]}<span class="tile-name">${name}</span><span class="tile-state">${pressed ? on : off}</span></button>`;

export default async ({ root }) => {
  const guides = (await loadGuides(root)).slice(0, 2);
  const featured = ['wifi-check', 'mesh-wifi', 'cctv', 'new-home', 'smart-home', 'tech-help'].map((id) => services.find((s) => s.id === id));
  const server = products.find((p) => p.id === 'home-server');

  const body = `
<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <h1>Your smart home should still work when the internet doesn’t.</h1>
      <p class="lead">Housemate is your home tech buddy in Greater KL. We fix WiFi, install CCTV and connect devices from any brand to one home server that runs on your own network.</p>
      <div class="btn-row">
        <a class="btn" href="/book/">Book a visit</a>
        ${whatsappButton('WhatsApp us', undefined, 'btn btn-ghost')}
      </div>
      <ul class="hero-points">
        <li>One number for anything tech in your home</li>
        <li>Open standards, so you’re never locked in</li>
        <li>You keep the admin login to your system</li>
      </ul>
    </div>
    <div class="demo" data-demo>
      <div class="demo-top">
        <div class="demo-net">
          <button class="switch" type="button" role="switch" aria-checked="true" aria-label="Internet connection" data-net></button>
          <span data-net-label>Internet on</span>
        </div>
        <span class="server-badge"><span class="dot" aria-hidden="true"></span>Home server running</span>
      </div>
      <div class="tiles">
        ${tile('light', 'Living room lights', 'On', 'Off', true)}
        ${tile('lock', 'Front door', 'Locked', 'Unlocked', true)}
        ${tile('aircon', 'Bedroom aircon', '24°C, cooling', 'Off', false)}
        ${tile('curtain', 'Curtains', 'Open', 'Closed', false)}
      </div>
      <p class="demo-status" data-status aria-live="polite">Try it: switch the internet off, then tap a device.</p>
    </div>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap">
    <div class="section-head">
      <h2>One number for anything tech in your home</h2>
      <p class="lead">Start with the problem in front of you. When you’re ready for more, we build on what’s already there.</p>
    </div>
    <div class="grid grid-3">
      ${featured
        .map(
          (s) => `<a class="card card-link" href="/services/#${s.id}"><h3>${esc(s.name)}</h3><p class="muted">${esc(s.summary)}</p><span class="more">See details</span></a>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section band">
  <div class="wrap">
    <div class="section-head">
      <h2>Built so you’re never stuck</h2>
      <p class="lead">Most smart home kits depend on an app company’s cloud. Ours runs in your home, on software anyone can support.</p>
    </div>
    <div class="grid grid-3">
      <div class="card"><h3>No internet required</h3><p>Automations run on a home server next to your router. Your lights and locks keep working when the internet or a cloud service goes down.</p></div>
      <div class="card"><h3>One app, any brand</h3><p>WiFi, Zigbee, Thread, Matter and Bluetooth devices all show up in one app, so you stop juggling one app per gadget.</p></div>
      <div class="card"><h3>You own it</h3><p>We use open standards, not our own locked-in system. If Housemate disappeared tomorrow, your home would keep working and anyone could take over.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>How a job works</h2></div>
    <ol class="steps">
      <li><h3>Message us</h3><p>Tell us your area and what’s bugging you on WhatsApp. Photos help.</p></li>
      <li><h3>Get a plan</h3><p>We visit or advise remotely, then send a written plan and quote.</p></li>
      <li><h3>We set it up</h3><p>Installation, configuration and testing, room by room.</p></li>
      <li><h3>Hand over</h3><p>A walkthrough, your own admin login and a summary of what we did.</p></li>
    </ol>
  </div>
</section>

<section class="section section-alt">
  <div class="wrap product-hero">
    <div class="product-visual">${serverIllustration}</div>
    <div>
      <h2>${esc(server.name)}</h2>
      <p class="lead">${esc(server.summary)}</p>
      <div class="btn-row"><a class="btn" href="/store/home-server/">See the home server</a></div>
    </div>
  </div>
</section>

${projectsSection()}
${reviewsSection()}

${
  guides.length
    ? `<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>Guides from our jobs</h2><p class="lead">Plain answers to the home tech questions we hear most.</p></div>
    <div class="guide-list">${guides
      .map(
        (g) => `<a class="card card-link guide-card" href="/guides/${g.slug}/"><p class="guide-meta">${esc(g.category || 'Guide')} · ${g.minutes} min read</p><h3>${esc(g.title)}</h3><p class="muted">${esc(g.description)}</p><span class="more">Read the guide</span></a>`
      )
      .join('')}</div>
    <p style="margin-top:20px"><a href="/guides/">All guides</a></p>
  </div>
</section>`
    : ''
}

${ctaStrip()}
`;

  return { path: '/', title: 'Home', body };
};
