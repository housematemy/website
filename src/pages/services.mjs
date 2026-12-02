import { services } from '../../site.config.mjs';
import { pageHead, serviceCard, ctaStrip } from '../components.mjs';

export default () => {
  const body = `
${pageHead({
  title: 'Services',
  lead: 'Everyday home tech, done properly. Fixed-price visits for the common jobs, a clear written quote for everything else.',
})}
<section class="section-tight">
  <div class="wrap">
    <div class="grid grid-3">
      ${services.map((s) => serviceCard(s)).join('')}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap grid grid-2">
    <div>
      <h2>Not sure what you need?</h2>
      <p class="lead">Start with a WiFi health check or a tech help visit. We look at your home, explain what’s going on and only recommend what will actually help.</p>
      <div class="btn-row"><a class="btn" href="/book/">Book a visit</a></div>
    </div>
    <div class="card">
      <h3>Every job includes</h3>
      <ul class="mark-list">
        <li>A written quote before any work starts</li>
        <li>Testing before we leave, room by room</li>
        <li>Your own logins for everything we set up</li>
        <li>A short summary of what we did, for your records</li>
      </ul>
    </div>
  </div>
</section>

${ctaStrip({ title: 'Something not on the list?', text: 'If it plugs in or connects to WiFi, ask us. We’ll tell you honestly if it’s not something we do.' })}
`;
  return {
    path: '/services/',
    title: 'Services',
    description: 'WiFi health checks, mesh WiFi, CCTV, new home setup, smart home and tech help visits in Greater KL.',
    body,
  };
};
