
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


/* Live product-category search */
const productSearch=document.getElementById('product-search');
if(productSearch){const cards=Array.from(document.querySelectorAll('.product-grid .product-card'));const status=document.getElementById('product-search-status');productSearch.addEventListener('input',()=>{const query=productSearch.value.trim().toLocaleLowerCase();let visible=0;cards.forEach(card=>{const match=!query||card.textContent.toLocaleLowerCase().includes(query)||(card.querySelector('img')?.alt||'').toLocaleLowerCase().includes(query);card.hidden=!match;if(match)visible++;});if(status)status.textContent=query?(visible?visible+' product categor'+(visible===1?'y':'ies')+' found.':'No matching category found. Try another product name.'):'Browse all product categories below.';});}
