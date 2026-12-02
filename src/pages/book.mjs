import { site, services } from '../../site.config.mjs';
import { esc } from '../lib/html.mjs';
import { pageHead, priceText } from '../components.mjs';

export default () => {
  const bookable = services.filter((s) => s.bookable);
  const anyPay = bookable.some((s) => s.hitpayLink);

  const book = {
    path: '/book/',
    title: 'Book a visit',
    description: 'Book a WiFi health check or tech help visit in Greater KL. We confirm your time on WhatsApp.',
    body: `
${pageHead({ title: 'Book a visit', lead: 'Pick a service and tell us when suits you. This opens WhatsApp with your details filled in, and we confirm the time there.' })}
<section class="section-tight" style="padding-bottom:72px">
  <div class="wrap">
    <form class="form" data-booking data-whatsapp="${site.whatsapp}" novalidate>
      <fieldset class="field choice-grid">
        <legend>Service</legend>
        ${bookable
          .map(
            (s, i) => `<label class="choice"><input type="radio" name="service" value="${s.id}" data-name="${esc(s.name)}"${
              s.hitpayLink ? ` data-pay="${esc(s.hitpayLink)}"` : ''
            }${i === 0 ? ' checked' : ''}><div><strong>${esc(s.name)} · ${esc(priceText(s, 'Price on request'))}</strong><span>${esc(s.summary)}</span></div></label>`
          )
          .join('')}
        <p class="small muted" style="margin:4px 0 0">Need something else? <a href="/services/">See all services</a> or just describe it in the notes.</p>
      </fieldset>
      <div class="field-row">
        <div class="field"><label for="name">Your name</label><input id="name" name="name" autocomplete="name" required></div>
        <div class="field"><label for="area">Area</label><input id="area" name="area" placeholder="For example, Mont Kiara" required></div>
      </div>
      <div class="field">
        <label for="home">Home type</label>
        <select id="home" name="home"><option>Condo or apartment</option><option>Terrace or link house</option><option>Semi-D or bungalow</option><option>Office or shop</option></select>
      </div>
      <div class="field-row">
        <div class="field"><label for="date">Preferred date</label><input id="date" name="date" type="date"></div>
        <div class="field"><label for="time">Preferred time</label><select id="time" name="time"><option>Morning</option><option>Afternoon</option><option>Evening</option><option>Any time</option></select></div>
      </div>
      <div class="field">
        <label for="notes">What’s the problem? <span class="muted">(optional)</span></label>
        <textarea id="notes" name="notes" rows="4" placeholder="For example: WiFi drops in the master bedroom, Unifi router"></textarea>
      </div>
      <p class="form-error" data-error hidden tabindex="-1" role="alert"></p>
      <div class="btn-row"><button class="btn" type="submit">Send booking on WhatsApp</button></div>
      <p class="small muted">Prefer to call? <a href="tel:${site.phoneE164}">${esc(site.phoneDisplay)}</a>. We use your details only to arrange this visit. See our <a href="/privacy-policy/">privacy policy</a>.</p>
    </form>
    ${
      anyPay
        ? `<div class="card" data-pay hidden style="max-width:620px;margin-top:24px"><h2 style="font-size:1.3rem">Already confirmed your slot?</h2><p class="muted">Pay securely with HitPay by online banking (FPX) or card.</p><a class="btn btn-ghost" href="#" rel="noopener">Pay for this visit</a></div>`
        : ''
    }
  </div>
</section>`,
  };

  const thanks = {
    path: '/thank-you/',
    title: 'Thank you',
    noindex: true,
    body: `
${pageHead({ title: 'Thank you, payment received', lead: 'We’ll message you on WhatsApp to confirm the details. Keep the HitPay receipt for your records.' })}
<section class="section-tight" style="padding-bottom:72px"><div class="wrap"><div class="btn-row"><a class="btn" href="/">Back to home</a><a class="btn btn-ghost" href="/guides/">Read our guides</a></div></div></section>`,
  };

  return [book, thanks];
};
