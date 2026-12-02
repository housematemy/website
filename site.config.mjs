// Everything about the business lives here. Edit this file to change
// prices, payment links, contact details, team, projects and reviews.
// A value of null means "not decided yet": the site hides it or shows
// "Ask for a quote" instead, so nothing half-finished goes live.

export const site = {
  name: 'Housemate',
  legalName: 'Housemate Automation Sdn. Bhd.',
  registration: '202301012707 (1506629-P)',
  url: 'https://www.housemate.my',
  tagline: 'Your home tech buddy in Greater KL',
  description:
    'WiFi, CCTV, networking and smart home automation for homes in Greater KL. One local home server, any brand, no internet required.',
  email: 'hello@housemate.my',
  phoneDisplay: '+6011 7525 7535',
  phoneE164: '+601175257535',
  whatsapp: '601175257535',
  // Required for online selling in Malaysia. Fill in before taking payments.
  address: null,
  serviceArea: 'Greater KL, and other areas of Malaysia on request',
  hours: [
    { days: 'Monday to Friday', time: '9:00am to 6:00pm' },
    { days: 'Saturday', time: '10:30am to 10:00pm' },
  ],
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/housemate.my' },
    { name: 'Facebook', url: 'https://www.facebook.com/housemate.my' },
    { name: 'Threads', url: 'https://www.threads.com/@housemate.my' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/housematemy' },
  ],
  // Paste your Google Business Profile review link here once it exists.
  googleReviewsUrl: null,
};

// Services. price is in RM; null shows "Ask for a quote".
// hitpayLink: paste the HitPay payment link for fixed-price services.
// bookable: shows the service on the booking page.
export const services = [
  {
    id: 'wifi-check',
    name: 'WiFi health check',
    summary: 'We test every room, find what is slowing you down and give you a written fix list.',
    includes: ['Home visit', 'Speed test in every room', 'Router settings review', 'Written fix list'],
    price: null,
    priceNote: 'Deductible from any job booked within 30 days',
    bookable: true,
    hitpayLink: null,
  },
  {
    id: 'mesh-wifi',
    name: 'Mesh WiFi setup',
    summary: 'Strong WiFi in every room, set up properly with your internet provider’s router.',
    includes: ['Coverage plan for your layout', 'Supply or set up mesh units', 'Router configuration', 'Speed test before and after'],
    price: null,
    priceNote: 'Plus hardware',
    bookable: false,
    hitpayLink: null,
  },
  {
    id: 'cctv',
    name: 'CCTV installation',
    summary: 'Cameras where they matter, recording locally, viewable from your phone.',
    includes: ['Camera placement plan', 'Cameras and recorder', 'Cabling and mounting', 'Phone app setup'],
    price: null,
    priceNote: null,
    bookable: false,
    hitpayLink: null,
  },
  {
    id: 'new-home',
    name: 'New home tech setup',
    summary: 'Getting your keys? We set up internet, WiFi, TV and smart locks before you move in.',
    includes: ['Internet and router setup', 'WiFi coverage', 'TV and streaming', 'Smart lock pairing'],
    price: null,
    priceNote: null,
    bookable: false,
    hitpayLink: null,
  },
  {
    id: 'smart-home',
    name: 'Smart home setup',
    summary: 'Lights, aircon, curtains and sensors on one local home server, controlled from one app.',
    includes: ['Housemate home server', 'Device integration, any brand', 'Automations planned with you', 'Handover with your own admin login'],
    price: null,
    priceNote: null,
    bookable: false,
    hitpayLink: null,
  },
  {
    id: 'tech-help',
    name: 'Tech help visit',
    summary: 'Up to two hours on any home tech problem: printers, TVs, routers, cameras, you name it.',
    includes: ['Home visit, up to 2 hours', 'Any home tech problem', 'Advice on what to replace, if anything'],
    price: null,
    priceNote: null,
    bookable: true,
    hitpayLink: null,
  },
  {
    id: 'care-plan',
    name: 'Care plan',
    summary: 'Remote support for your network and smart home, plus a yearly check-up visit.',
    includes: ['Remote support on WhatsApp', 'Home server updates and backups', 'One check-up visit a year'],
    price: null,
    priceNote: 'Per year',
    bookable: false,
    hitpayLink: null,
  },
];

// Products for the store.
export const products = [
  {
    id: 'home-server',
    name: 'Housemate Home Server',
    summary:
      'A small, quiet server that sits next to your router and runs your whole smart home locally. No cloud, no subscription, any brand.',
    price: null,
    hitpayLink: null,
    // Shipping is Malaysia only for now. Overseas buyers are asked to message first.
    shipsTo: 'Malaysia',
    // Fill these in with the real specifications.
    specs: [
      { label: 'Software', value: 'Open-source home automation platform, pre-installed and configured' },
      { label: 'Connects with', value: 'WiFi, Zigbee, Thread, Matter and Bluetooth devices' },
      { label: 'Hardware', value: null },
      { label: 'Storage', value: null },
      { label: 'Power', value: null },
      { label: 'Warranty', value: null },
    ],
  },
];

// The team. photo is a path under public/assets/images, or null for initials.
// Only use real photos of the real person.
export const team = [
  { name: 'Andrew Raj', role: 'Consultant', bio: null, photo: null },
  { name: 'Teo Zhi Qin', role: 'Chief Community Manager', bio: null, photo: null },
];

// Finished projects. Leave empty until you have real ones with the client's
// permission. Never include addresses, house numbers or entrance camera views.
// { title, area, summary, items: [...], photo }
export const projects = [];

// Reviews. Only real reviews, with the client's permission.
// { quote, name, area, source }   source: 'Google' | 'WhatsApp' | ...
export const reviews = [];

export const nav = [
  { label: 'Services', href: '/services/' },
  { label: 'Store', href: '/store/' },
  { label: 'Guides', href: '/guides/' },
  { label: 'Help', href: '/help/' },
  { label: 'About', href: '/about/' },
];
