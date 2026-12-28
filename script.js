const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    });
  });

  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    }
  });
}

document.querySelectorAll('[data-product]').forEach(link => {
  link.addEventListener('click', () => {
    const product = document.getElementById('product');
    if (product) product.value = link.dataset.product || '';
  });
});

const enquiryForm = document.getElementById('enquiry-form');

if (enquiryForm) {
  enquiryForm.addEventListener('submit', event => {
    event.preventDefault();

    if (!enquiryForm.reportValidity()) return;

    const data = new FormData(enquiryForm);
    const rawPhone = String(data.get('phone') || '').trim();
    const phoneDigits = rawPhone.replace(/\D/g, '');

    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      const phoneInput = enquiryForm.querySelector('[name="phone"]');
      if (phoneInput) {
        phoneInput.setCustomValidity('Please enter a valid mobile number.');
        phoneInput.reportValidity();
        phoneInput.addEventListener('input', () => phoneInput.setCustomValidity(''), { once: true });
      }
      return;
    }

    const message = [
      'Hello K P INDUSTRIES,',
      '',
      'I would like to enquire about:',
      'Product: ' + String(data.get('product') || '').trim(),
      'Name: ' + String(data.get('name') || '').trim(),
      'Company: ' + (String(data.get('company') || '').trim() || 'Not provided'),
      'Mobile: ' + rawPhone,
      'Message: ' + (String(data.get('message') || '').trim() || 'Please contact me.')
    ].join('\n');

    const whatsappUrl = 'https://wa.me/919408339596?text=' + encodeURIComponent(message);
    const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    if (!opened) window.location.href = whatsappUrl;
  });
}

const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = String(new Date().getFullYear());
