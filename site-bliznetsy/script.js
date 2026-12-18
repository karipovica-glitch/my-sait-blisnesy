const burger = document.querySelector('.burger');
const nav = document.querySelector('#nav');

burger?.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    burger?.setAttribute('aria-expanded', 'false');
  });
});

const form = document.querySelector('#bookingForm');
const message = document.querySelector('#formMessage');

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  let valid = true;

  form.querySelectorAll('[required]').forEach((field) => {
    const ok = field.value.trim() !== '';
    field.classList.toggle('is-invalid', !ok);
    if (!ok) valid = false;
  });

  const phone = form.querySelector('#phone');
  const phoneOk = /^\+?[\d\s\-()]{10,}$/.test(phone.value.trim());
  phone.classList.toggle('is-invalid', !phoneOk);
  if (!phoneOk) valid = false;

  if (!valid) {
    message.textContent = 'Проверьте поля, выделенные рамкой.';
    message.style.color = '#111';
    return;
  }

  const name = form.querySelector('#name').value.trim();
  const service = form.querySelector('#service').value.trim();
  const phoneVal = form.querySelector('#phone').value.trim();
  const dateVal = form.querySelector('#date').value;
  message.textContent = `${name}, спасибо! Сейчас откроется WhatsApp для подтверждения записи.`;
  message.style.color = '#333';

  const lines = [
    'Здравствуйте! Хочу записаться в студию "Близнецы".',
    `Имя: ${name}`,
    `Телефон: ${phoneVal}`,
    `Услуга: ${service}`,
    dateVal ? `Удобный день: ${dateVal}` : null,
  ].filter(Boolean);
  const waUrl = `https://wa.me/79969000298?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(waUrl, '_blank');
  form.reset();
});

form?.querySelectorAll('input, select').forEach((field) => {
  field.addEventListener('input', () => field.classList.remove('is-invalid'));
});

// QR code: for a hosted site it opens the site URL; for local file preview it opens WhatsApp chat.
const qrTarget = document.querySelector('#qrcode');
if (qrTarget && window.QRCode) {
  const pageUrl = window.location.href.split('#')[0];
  const qrUrl = window.location.protocol === 'file:'
    ? 'https://wa.me/79969000298?text=' + encodeURIComponent('Здравствуйте! Хочу записаться в студию "Близнецы".')
    : pageUrl;
  new QRCode(qrTarget, {
    text: qrUrl,
    width: 140,
    height: 140,
    colorDark: '#111111',
    colorLight: '#ffffff',
    correctLevel: QRCode.CorrectLevel.M,
  });
}
