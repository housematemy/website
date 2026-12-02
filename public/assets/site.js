// Small enhancements. Every page still works without JavaScript.
document.documentElement.classList.add('js');

// Mobile menu
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const list = document.getElementById('nav-list');
  if (!toggle || !list) return;
  toggle.addEventListener('click', () => {
    const open = list.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && list.classList.contains('open')) {
      list.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'Menu';
      toggle.focus();
    }
  });
})();

// Home page demo: switch the internet off, devices keep responding
(() => {
  const demo = document.querySelector('[data-demo]');
  if (!demo) return;
  const net = demo.querySelector('[data-net]');
  const netLabel = demo.querySelector('[data-net-label]');
  const status = demo.querySelector('[data-status]');
  const say = (msg) => { status.textContent = msg; };
  const online = () => net.getAttribute('aria-checked') === 'true';

  net.addEventListener('click', () => {
    const on = !online();
    net.setAttribute('aria-checked', String(on));
    netLabel.textContent = on ? 'Internet on' : 'Internet off';
    say(on
      ? 'Internet back on. Nothing changed for your devices, because they never needed it.'
      : 'Internet is off. Tap a device: it still responds, because your home server runs everything locally.');
  });

  demo.querySelectorAll('[data-tile]').forEach((tile) => {
    const [onText, offText] = tile.dataset.states.split('|');
    tile.addEventListener('click', () => {
      const pressed = tile.getAttribute('aria-pressed') !== 'true';
      tile.setAttribute('aria-pressed', String(pressed));
      tile.querySelector('.tile-state').textContent = pressed ? onText : offText;
      const name = tile.querySelector('.tile-name').textContent;
      say(online()
        ? `${name}: ${pressed ? onText : offText}. Now try switching the internet off.`
        : `${name}: ${pressed ? onText : offText}, with no internet. That is local control.`);
    });
  });
})();

// Booking form: builds a WhatsApp message, and offers payment when a link exists
(() => {
  const form = document.querySelector('[data-booking]');
  if (!form) return;
  const number = form.dataset.whatsapp;
  const error = form.querySelector('[data-error]');
  const payBox = document.querySelector('[data-pay]');
  const payLink = payBox && payBox.querySelector('a');

  // /book/?service=wifi-check preselects that service
  const wanted = new URLSearchParams(location.search).get('service');
  const preset = wanted && form.querySelector(`input[name="service"][value="${CSS.escape(wanted)}"]`);
  if (preset) preset.checked = true;

  const dateInput = form.querySelector('#date');
  if (dateInput) {
    const t = new Date();
    t.setDate(t.getDate() + 1);
    dateInput.min = t.toISOString().slice(0, 10);
  }

  const updatePay = () => {
    if (!payBox) return;
    const chosen = form.querySelector('input[name="service"]:checked');
    const link = chosen && chosen.dataset.pay;
    payBox.hidden = !link;
    if (link) payLink.href = link;
  };
  form.addEventListener('change', updatePay);
  updatePay();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const service = form.querySelector('input[name="service"]:checked');
    const missing = [];
    if (!service) missing.push('a service');
    if (!String(data.get('name') || '').trim()) missing.push('your name');
    if (!String(data.get('area') || '').trim()) missing.push('your area');
    if (missing.length) {
      error.textContent = `Please add ${missing.join(' and ')}.`;
      error.hidden = false;
      error.focus();
      return;
    }
    error.hidden = true;
    const lines = [
      'Hi Housemate, I’d like to book a visit.',
      `Service: ${service.dataset.name}`,
      `Name: ${data.get('name')}`,
      `Area: ${data.get('area')}`,
      `Home type: ${data.get('home')}`,
      data.get('date') ? `Preferred date: ${data.get('date')} (${data.get('time')})` : `Preferred time: ${data.get('time')}`,
    ];
    const notes = String(data.get('notes') || '').trim();
    if (notes) lines.push(`Notes: ${notes}`);
    window.open(`https://wa.me/${number}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
})();
