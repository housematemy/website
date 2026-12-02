import { pageHead } from '../components.mjs';

export default () => ({
  path: '/404/',
  title: 'Page not found',
  noindex: true,
  body: `
${pageHead({ title: 'We couldn’t find that page', lead: 'It may have moved when we rebuilt the site. Try one of these instead.' })}
<section class="section-tight" style="padding-bottom:72px">
  <div class="wrap">
    <div class="btn-row">
      <a class="btn" href="/">Go to the home page</a>
      <a class="btn btn-ghost" href="/services/">See our services</a>
      <a class="btn btn-ghost" href="/guides/">Read our guides</a>
    </div>
  </div>
</section>`,
});
