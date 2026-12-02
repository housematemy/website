import { site, team } from '../../site.config.mjs';
import { esc } from '../lib/html.mjs';
import { pageHead, ctaStrip, reviewsSection } from '../components.mjs';

const initials = (name) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

export default () => {
  const body = `
${pageHead({
  title: 'About Housemate',
  lead: 'Smart homes tend to break in the same ways: too many apps, cloud services that go down, and systems only the installer can fix. Housemate is built to avoid all three.',
})}
<section class="section-tight">
  <div class="wrap narrow">
    <h2>What we believe</h2>
    <p>Your home should be under your control, inside your own network. So we build on open standards instead of a system of our own. That way you’re never dependent on us, an app company, or the internet to switch on your lights.</p>
    <p>We’d love to stay your housemate for years. But if we ever went out of business, your home would keep working, and any capable installer could pick up where we left off.</p>
    <h2>How we work</h2>
    <ul class="mark-list">
      <li>We explain things in plain language and recommend only what you need.</li>
      <li>You get a written quote before we start.</li>
      <li>You receive the admin logins and a summary of everything we set up.</li>
      <li>We don’t open ports on your network. Remote access, if you want it, goes through an encrypted tunnel.</li>
    </ul>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>The team</h2></div>
    <div class="grid grid-2">
      ${team
        .map(
          (p) => `<div class="card person">
        <div class="avatar">${p.photo ? `<img src="${p.photo}" alt="" loading="lazy">` : `<span aria-hidden="true">${initials(p.name)}</span>`}</div>
        <div><h3 style="margin:0">${esc(p.name)}</h3><p class="muted" style="margin:0">${esc(p.role)}</p>${p.bio ? `<p style="margin:8px 0 0">${esc(p.bio)}</p>` : ''}</div>
      </div>`
        )
        .join('')}
    </div>
  </div>
</section>

${reviewsSection()}

<section class="section section-alt">
  <div class="wrap narrow">
    <h2>Company details</h2>
    <p>${esc(site.legalName)}<br>Company registration: ${esc(site.registration)}${site.address ? `<br>${esc(site.address)}` : ''}<br>Serving ${esc(site.serviceArea)}</p>
  </div>
</section>

${ctaStrip()}
`;
  return {
    path: '/about/',
    title: 'About us',
    description: 'Housemate Automation is a home tech and smart home company in Greater KL that builds on open standards, so you’re never locked in.',
    body,
  };
};
