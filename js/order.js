(() => {
  const $ = (s) => document.querySelector(s);
  const category = $('#item-category');
  const size = $('#item-size');
  const sizeOptions = {
    Shirt: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    Jorts: ['S', 'M', 'L', 'XL'],
    Slippers: ['37', '38', '39', '40', '41', '42', '43', '44', '45'],
    Caps: ['S', 'M', 'L', 'XL']
  };
  const sizeHelp = $('#size-help');
  const form = $('#order-form');
  const result = $('#order-result');
  const summary = $('#order-summary');
  let orderText = '';
  let selectedProduct = null;

  // Every product/design photo in pictures/ is available for selection.
  // The store logo is intentionally excluded from the product picker.
  const productPhotos = [
  "796573118_122295305804059466_6172057606202110165_n.jpg",
  "808786586_122295601862059466_1199629009112395280_n.jpg",
  "808802583_122294228480059466_4096014988469545309_n.jpg",
  "812195735_122294617538059466_9043446027857128391_n.jpg",
  "813901328_122294616620059466_522475741462079061_n.jpg",
  "814575152_122294614832059466_5207917474777859004_n.jpg",
  "814740737_122294614148059466_6879308955113678338_n.jpg",
  "848891536_122301103874059466_1677935921933058693_n.jpg",
  "855503828_122299945268059466_5019091587249821579_n.jpg",
  "857501022_122299945226059466_4596856400766855485_n.jpg",
  "859057993_122299945280059466_1488875803279169899_n.jpg",
  "859107126_122299945322059466_3527688122760926771_n.jpg",
  "859136881_122299945256059466_370538210187518941_n.jpg",
  "859393516_122299945238059466_4075822569249195820_n.jpg",
  "859475449_122299945292059466_8662911097288624940_n.jpg",
  "859512502_122299945310059466_3104244256128635834_n.jpg",
  "860225630_122299944968059466_1551566869150018111_n.jpg",
  "903612857_122303361200059466_4154983222789508648_n.jpg",
  "903841321_122303679014059466_1473736208436748552_n.jpg",
  "903872859_122303361176059466_3534732354436107290_n.jpg",
  "903973319_122303361092059466_3298320551601511198_n.jpg",
  "904473079_122303679032059466_5694673429859624883_n.jpg",
  "904522118_122303361188059466_1330516993690251408_n.jpg",
  "905128565_122303679008059466_3695107852532694302_n.jpg",
  "905979628_122303975378059466_785197817143601761_n.jpg",
  "907889590_122304155840059466_828896126750674551_n.jpg",
  "910778011_122304426758059466_4243651040651362805_n.jpg",
  "914505268_122304564332059466_2523291548274586319_n.jpg",
  "919346724_122304881240059466_3585268099099642154_n.jpg",
  "928221474_122306851538059466_6659812548314778316_n.jpg"
];
  const productGrid = $('#product-grid');
  const selectedProductLabel = $('#selected-product');

  productPhotos.forEach((filename, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'product-option';
    button.dataset.name = `Photo design ${String(index + 1).padStart(2, '0')}`;
    button.dataset.category = '';
    button.setAttribute('aria-pressed', 'false');

    const img = document.createElement('img');
    img.src = `pictures/${filename}`;
    img.alt = `Design photo ${index + 1}`;
    img.loading = 'lazy';
    img.decoding = 'async';

    const name = document.createElement('span');
    name.textContent = `Design ${String(index + 1).padStart(2, '0')}`;
    const note = document.createElement('small');
    note.textContent = 'TAP TO SELECT';

    button.append(img, name, note);
    productGrid.appendChild(button);
  });

  productGrid.addEventListener('click', (event) => {
    const button = event.target.closest('.product-option');
    if (!button) return;
    productGrid.querySelectorAll('.product-option').forEach((option) => option.setAttribute('aria-pressed', 'false'));
    button.setAttribute('aria-pressed', 'true');
    selectedProduct = {
      name: button.dataset.name,
      category: category.value,
      image: button.querySelector('img').getAttribute('src')
    };
    $('#item-name').value = button.dataset.name;
    selectedProductLabel.innerHTML = `Selected: <strong>${button.dataset.name}</strong>. Choose the correct size below.`;
  });

  function updateSizes() {
    const options = sizeOptions[category.value] || [];
    size.innerHTML = '<option value="">Choose a size</option>' +
      options.map(option => `<option value="${option}">${option}</option>`).join('');
    sizeHelp.textContent = category.value === 'Slippers'
      ? 'Slipper sizes: 37–45.'
      : category.value === 'Caps'
        ? 'Cap sizes: S–XL.'
        : category.value === 'Jorts'
          ? 'Jorts sizes: S–XL.'
          : category.value === 'Shirt'
            ? 'Shirt sizes: XS–XXL.'
            : 'Choose a product type above to see its available sizes.';
    if (selectedProduct) selectedProduct.category = category.value;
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
