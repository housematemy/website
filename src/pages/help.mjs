import { pageHead, faqList, faqJsonLd, ctaStrip } from '../components.mjs';

const groups = [
  {
    title: 'Our services',
    items: [
      { q: 'Which areas do you cover?', a: ['We focus on Greater KL and serve other parts of Malaysia on request. Message us your area and we’ll confirm.'] },
      { q: 'Can you work with devices I already own?', a: ['Usually, yes. Send us the brands and models on WhatsApp. We’ll tell you what connects, what doesn’t, and what we’d replace.'] },
      { q: 'Do you give a quote before starting?', a: ['Always. Fixed-price visits show their price up front. For bigger jobs we send a written quote first, with hardware and labour listed separately.'] },
      { q: 'What happens if something stops working after you leave?', a: ['Message us on WhatsApp. Because you hold the admin logins, you’re never dependent on us alone to keep things running.'] },
    ],
  },
  {
    title: 'The home server',
    items: [
      { q: 'What is a home server?', a: ['A small computer that runs a home automation system. It sits next to your router and connects your devices, whatever language they speak: WiFi, Zigbee, Thread, Matter or Bluetooth.'] },
      { q: 'Why not just use each brand’s app?', a: ['Brand apps usually depend on that company’s cloud. If the internet or their service goes down, or they stop supporting a product, your devices can stop working. A home server keeps control inside your home.'] },
      { q: 'What if the server fails?', a: ['We always plan a fallback, so important things like lights and locks can still be controlled directly if the server is offline. We look at how critical each device is when we plan your setup.'] },
      { q: 'Can the server be hacked?', a: ['It runs on the same operating system used by millions of servers worldwide. We don’t open ports on your network. If you want remote access, it goes through an encrypted tunnel.'] },
      { q: 'What if Housemate goes out of business?', a: ['Your home keeps working. We use open standards rather than our own locked-in system, so any capable installer could take over.'] },
    ],
  },
  {
    title: 'Bookings and payments',
    items: [
      { q: 'How do I book a visit?', a: ['Use the <a href="/book/">booking page</a>. It opens WhatsApp with your details filled in, and we confirm the date and time with you there.'] },
      { q: 'How can I pay?', a: ['We take online banking (FPX) and debit or credit cards through our payment provider, HitPay. We send a secure payment link for confirmed jobs.'] },
      { q: 'Can I reschedule?', a: ['Yes. Message us on WhatsApp as early as you can and we’ll find another slot.'] },
    ],
  },
  {
    title: 'Orders and shipping',
    items: [
      { q: 'Where do you ship?', a: ['Within Malaysia for now. If you’re overseas and interested in the home server, message us first so we can check shipping and support for your country.'] },
      { q: 'Where can I find your returns and warranty terms?', a: ['See <a href="/shipping-and-returns/">shipping and returns</a> and <a href="/warranty/">warranty</a>.'] },
    ],
  },
];

export default () => {
  const body = `
${pageHead({ title: 'Help and FAQ', lead: 'Quick answers to the questions we get most. Can’t find yours? Ask us on WhatsApp.' })}
<section class="section-tight" style="padding-bottom:72px">
  <div class="wrap narrow">
    ${groups.map((g) => `<h2>${g.title}</h2>${faqList(g.items)}`).join('')}
  </div>
</section>
${ctaStrip({ title: 'Still have a question?', text: 'Message us on WhatsApp. A real person replies.' })}
`;
  return {
    path: '/help/',
    title: 'Help and FAQ',
    description: 'Answers about Housemate’s services, the home server, bookings, payments and shipping.',
    body,
    jsonLd: faqJsonLd(groups.flatMap((g) => g.items)),
  };
};
