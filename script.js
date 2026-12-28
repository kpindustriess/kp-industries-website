
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('.nav a').forEach(a => {
    a.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

document.querySelectorAll('[data-product]').forEach(link => {
  link.addEventListener('click', () => {
    const product = document.getElementById('product');
    if (product) product.value = link.dataset.product;
  });
});

const enquiryForm = document.getElementById('enquiry-form');

if (enquiryForm) {
  enquiryForm.addEventListener('submit', e => {
    e.preventDefault();

    const d = new FormData(e.currentTarget);

    const msg = `Hello K P INDUSTRIES,

I would like to enquire about:
Product: ${d.get('product')}
Name: ${d.get('name')}
Company: ${d.get('company') || 'Not provided'}
Mobile: ${d.get('phone')}
Message: ${d.get('message') || 'Please contact me.'}`;

    window.open(
      `https://wa.me/919408339596?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener'
    );
  });
}

const yearElement = document.getElementById('year');
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// Basic client-side validation for the WhatsApp enquiry hand-off.
const phoneInput = document.querySelector('#phone');
if (phoneInput) {
  phoneInput.addEventListener('input', () => {
    phoneInput.setCustomValidity('');
  });
}

