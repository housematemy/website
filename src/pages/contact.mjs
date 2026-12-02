import { site } from '../../site.config.mjs';
import { esc } from '../lib/html.mjs';
import { whatsappButton } from '../layout.mjs';
import { pageHead } from '../components.mjs';

export default () => {
  const body = `
${pageHead({ title: 'Contact us', lead: 'WhatsApp is the fastest way to reach us. Tell us your area and what you need, and send photos if you can.' })}
<section class="section-tight">
  <div class="wrap grid grid-2">
    <div class="card">
      <h2 style="font-size:1.5rem">Message or call</h2>
      <div class="btn-row">${whatsappButton('Chat on WhatsApp')}<a class="btn btn-ghost" href="tel:${site.phoneE164}">Call ${esc(site.phoneDisplay)}</a></div>
      <p style="margin-top:18px">Email: <a href="mailto:${site.email}">${esc(site.email)}</a></p>
      <p class="muted">Want a visit? <a href="/book/">Book one online</a> and we’ll confirm the time on WhatsApp.</p>
    </div>
    <div class="card">
      <h2 style="font-size:1.5rem">Hours</h2>
      <ul class="mark-list">${site.hours.map((h) => `<li>${esc(h.days)}: ${esc(h.time)}</li>`).join('')}</ul>
      <h2 style="font-size:1.5rem;margin-top:24px">Where we work</h2>
      <p>${esc(site.serviceArea)}. We come to you.</p>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap narrow">
    <h2>Follow our work</h2>
    <p>${site.social.map((s) => `<a href="${s.url}" rel="noopener" target="_blank">${esc(s.name)}</a>`).join(' · ')}</p>
  </div>
</section>
`;
  return { path: '/contact/', title: 'Contact us', description: `WhatsApp ${site.phoneDisplay} or email ${site.email}. Serving ${site.serviceArea}.`, body };
};
