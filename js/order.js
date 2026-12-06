(() => {
  const $ = (s) => document.querySelector(s);
  const category = $('#item-category');
  const size = $('#item-size');
  const sizeOptions = {
    Clothing: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    Slippers: ['37', '38', '39', '40', '41', '42', '43', '44', '45'],
    Caps: ['S', 'M', 'L', 'XL']
  };
  const sizeHelp = $('#size-help');
  const form = $('#order-form');
  const result = $('#order-result');
  const summary = $('#order-summary');
  let orderText = '';
  let selectedProduct = null;

  // Product photos are selected from the local pictures/ folder.
  const productGrid = $('#product-grid');
  const selectedProductLabel = $('#selected-product');
  productGrid.querySelectorAll('.product-option').forEach((button) => {
    button.addEventListener('click', () => {
      productGrid.querySelectorAll('.product-option').forEach((option) => option.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      selectedProduct = {
        name: button.dataset.name,
        category: button.dataset.category,
        image: button.querySelector('img').getAttribute('src')
      };
      category.value = selectedProduct.category;
      updateSizes();
      $('#item-name').value = selectedProduct.name;
      size.value = '';
      selectedProductLabel.innerHTML = `Selected: <strong>${selectedProduct.name}</strong>. Choose the correct size below.`;
    });
  });

  function updateSizes() {
    const options = sizeOptions[category.value] || [];
    size.innerHTML = '<option value="">Choose a size</option>' +
      options.map(option => `<option value="${option}">${option}</option>`).join('');
    sizeHelp.textContent = category.value === 'Slippers'
      ? 'Slipper sizes: 37–45.'
      : category.value === 'Caps'
        ? 'Cap sizes: S–XL.'
        : 'Clothing sizes: XS–XXL.';
  }
  category.addEventListener('change', updateSizes);
  updateSizes();

  $('#year').textContent = new Date().getFullYear();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    orderText = [
      'VAPOR SPOT — ORDER REQUEST',
      `Name: ${data.get('customerName')}`,
      `Contact number: ${data.get('customerPhone')}`,
      `Category: ${data.get('category')}`,
      `Item / design: ${data.get('itemName')}`,
      `Selected product photo: ${selectedProduct ? selectedProduct.image : 'No photo selected'}`, 
      `Size: ${data.get('size')}`,
      `Quantity: ${data.get('quantity')}`,
      `Preference: ${data.get('preference')}`,
      `Notes: ${data.get('notes') || 'None'}`,
      '',
      'Please confirm availability, pricing, and order arrangements. Thank you!'
    ].join('\n');
    summary.textContent = orderText;
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  $('#copy-order').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(orderText);
      $('#copy-order').innerHTML = 'Copied! <span>✓</span>';
    } catch {
      const temp = document.createElement('textarea');
      temp.value = orderText;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      temp.remove();
      $('#copy-order').innerHTML = 'Copied! <span>✓</span>';
    }
  });

  // Responsive mobile navigation.
  const menu = $('.menu-toggle');
  const nav = $('#main-nav');
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('open');
    document.body.classList.remove('menu-open');
  }));
})();
