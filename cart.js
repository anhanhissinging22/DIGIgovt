(() => {
  const catalog = {
    neighbourhood: {
      name: 'DIGIneighbourhood', value: 'DIGIneighbour',
      plans: {
        basic: { name: 'Basic – Quản lý cơ bản', deployment: 69000000, license: 36000000, scale: 'Tối đa 10 tổ dân phố, 50 tài khoản', fit: 'UBND xã/phường quy mô nhỏ hoặc triển khai thử nghiệm', features: ['Quản lý thông tin tổ dân phố, địa bàn và địa chỉ', 'Quản lý cán bộ và tổ chức đoàn thể', 'Quản lý thông tin cơ sở thuộc phạm vi quản lý', 'Báo cáo, thống kê cơ bản', 'Quản lý tài khoản và phân quyền'] },
        professional: { name: 'Professional – Quản trị toàn diện', deployment: 129000000, license: 60000000, scale: 'Tối đa 30 tổ dân phố, 200 tài khoản', fit: 'UBND xã/phường có nhu cầu quản lý nhiều nghiệp vụ', features: ['Bao gồm toàn bộ Basic', 'Quản lý nhiệm vụ, tiến độ, hoạt động và sự kiện cộng đồng', 'Quản lý nhà văn hóa, cơ sở vật chất và cơ sở cho thuê', 'Quản lý di tích, cơ sở tôn giáo, câu lạc bộ và tổ chức xã hội', 'Báo cáo tổng hợp theo tổ dân phố', 'Phân quyền theo cấp tổ chức, theo dõi lịch sử cập nhật'] },
        enterprise: { name: 'Enterprise – Quản trị tập trung cấp phường', deployment: 219000000, license: 96000000, scale: 'Không giới hạn tổ dân phố theo hợp đồng, tối đa 500 tài khoản', fit: 'UBND phường có nhiều tổ dân phố và nhu cầu quản trị tập trung', features: ['Bao gồm toàn bộ Professional', 'Dashboard toàn phường, quản lý dữ liệu tập trung', 'Phân quyền đa cấp, báo cáo và thống kê nâng cao', 'Xuất biểu mẫu tùy chỉnh, tích hợp API được phép', 'Hỗ trợ kỹ thuật ưu tiên, tùy chỉnh quy trình nghiệp vụ'] },
      },
    },
    land: {
      name: 'DIGIland', value: 'DIGIland',
      plans: {
        basic: { name: 'Basic – Quản lý hồ sơ đất đai', deployment: 90000000, license: 48000000, scale: '', fit: 'Đơn vị cần số hóa và quản lý hồ sơ đất đai', features: ['Quản lý thửa đất, mã giấy chứng nhận và chủ sử dụng', 'Quản lý hồ sơ địa chính dạng số', 'Lưu trữ tài liệu, hình ảnh và tra cứu hồ sơ', 'Tìm kiếm theo mã giấy chứng nhận', 'Thống kê cơ bản'] },
        professional: { name: 'Professional – Quản lý dữ liệu địa chính', deployment: 180000000, license: 96000000, scale: '', fit: 'Cơ quan có nhiều hồ sơ và cán bộ cùng khai thác dữ liệu', features: ['Bao gồm toàn bộ Basic', 'Quản lý lịch sử biến động dữ liệu và hồ sơ', 'Nhiều tài liệu cho một thửa đất, quản lý người sử dụng đất', 'Tra cứu, lọc dữ liệu và quy trình cập nhật nâng cao', 'Phân quyền nghiệp vụ, nhật ký thao tác', 'Báo cáo nâng cao, nhập dữ liệu hàng loạt'] },
        enterprise: { name: 'Enterprise – Quản trị dữ liệu đất đai nâng cao', deployment: 320000000, license: 160000000, scale: '', fit: 'Cơ quan quản lý tập trung và khai thác dữ liệu không gian', features: ['Bao gồm toàn bộ Professional', 'Tích hợp GIS, hiển thị thửa đất và quản lý dữ liệu không gian', 'Tích hợp API với hệ thống bên ngoài', 'Phân quyền chuyên sâu, nhật ký kiểm toán', 'Báo cáo tùy chỉnh, di chuyển dữ liệu từ hệ thống cũ', 'Hỗ trợ ưu tiên và tùy chỉnh quy trình nghiệp vụ'] },
      },
    },
    house: {
      name: 'DIGIhouse', value: 'DIGIhouse',
      plans: {
        basic: { name: 'Basic – Quản lý tài sản', deployment: 60000000, license: 36000000, scale: 'Tối đa 50 cơ sở, 30 tài khoản', fit: '', features: ['Quản lý cơ sở, nhà ở và tài sản', 'Quản lý chủ sở hữu và người thuê', 'Theo dõi tình trạng khai thác', 'Tra cứu thông tin và báo cáo cơ bản'] },
        professional: { name: 'Professional – Quản lý khai thác và cho thuê', deployment: 120000000, license: 72000000, scale: 'Tối đa 200 cơ sở, 100 tài khoản', fit: 'Đơn vị quản lý nhà ở, cơ sở vật chất và hoạt động cho thuê', features: ['Bao gồm toàn bộ Basic', 'Quản lý nhiều cơ sở, chủ sở hữu và lượt thuê', 'Theo dõi thời hạn, lịch sử, hợp đồng và gia hạn thuê', 'Quản lý người thuê, tình trạng trống và sức chứa', 'Báo cáo tình hình khai thác'] },
        enterprise: { name: 'Enterprise – Quản trị tài sản tập trung', deployment: 220000000, license: 120000000, scale: 'Tối đa 1.000 cơ sở, 500 tài khoản', fit: '', features: ['Bao gồm toàn bộ Professional', 'Quản lý nhiều đơn vị, danh mục và biến động tài sản', 'Báo cáo hiệu suất khai thác, quy trình phê duyệt', 'Phân quyền theo đơn vị, dashboard tổng hợp', 'API tích hợp, hỗ trợ ưu tiên', 'Tùy chỉnh biểu mẫu báo cáo'] },
      },
    },
  };
  const bundleDefs = {
    duo01: { name: 'DIGI Duo 01 – Quản trị địa bàn', products: ['neighbourhood', 'house'], installDiscountSecond: .08, licenseDiscountSecond: .05 },
    duo02: { name: 'DIGI Duo 02 – Quản lý đất đai và nhà ở', products: ['land', 'house'], installDiscountSecond: .08, licenseDiscountSecond: .05 },
    duo03: { name: 'DIGI Duo 03 – Quản trị chính quyền cơ sở', products: ['neighbourhood', 'land'], installDiscountSecond: .08, licenseDiscountSecond: .05 },
    complete: { name: 'DIGI Complete – Quản trị toàn diện', products: ['neighbourhood', 'land', 'house'], installDiscountAll: .12, licenseDiscountAll: .10 },
  };
  const storageKey = 'digigovt-consultation-cart';
  let items = [];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    items = Array.isArray(saved) ? saved.map(restoreItem).filter(Boolean) : [];
  } catch { items = []; }

  function restoreItem(saved) {
    if (typeof saved === 'string' && catalog[saved]) return productItem(saved, 'basic');
    if (!saved || typeof saved !== 'object' || !Array.isArray(saved.components)) return null;
    if (!saved.components.every(part => catalog[part.product]?.plans[part.tier])) return null;
    if (bundleDefs[saved.bundleId]) return { ...saved, name: bundleDefs[saved.bundleId].name };
    return saved;
  }
  function money(value, unit = 'đồng') { return `${new Intl.NumberFormat('vi-VN').format(Math.round(value))} ${unit}`; }
  function component(product, tier) { return { product, tier }; }
  function productItem(product, tier) {
    const plan = catalog[product].plans[tier];
    return { id: `product:${product}:${tier}`, name: `${catalog[product].name} – ${plan.name}`, type: 'product', components: [component(product, tier)] };
  }
  function bundleItem(id, tiers) {
    const bundle = bundleDefs[id];
    return { id: `bundle:${id}:${tiers.join('-')}`, name: bundle.name, type: id === 'complete' ? 'complete' : 'duo', bundleId: id, components: bundle.products.map((product, index) => component(product, tiers[index])) };
  }
  function totals(item) {
    const bundle = item.type === 'product' ? null : bundleDefs[item.bundleId];
    let deployment = 0;
    let license = 0;
    item.components.forEach((part, index) => {
      const plan = catalog[part.product].plans[part.tier];
      let install = plan.deployment;
      let annual = plan.license;
      if (bundle?.installDiscountAll) install *= 1 - bundle.installDiscountAll;
      else if (bundle?.installDiscountSecond && index === 1) install *= 1 - bundle.installDiscountSecond;
      if (bundle?.licenseDiscountAll) annual *= 1 - bundle.licenseDiscountAll;
      else if (bundle?.licenseDiscountSecond && index === 1) annual *= 1 - bundle.licenseDiscountSecond;
      deployment += install;
      license += annual;
    });
    return { deployment, license, yearOne: deployment + license };
  }
  function formatBreakdown(item) {
    const total = totals(item);
    return `Triển khai ${money(total.deployment)} · Bản quyền năm đầu ${money(total.license)} · Tổng năm đầu ${money(total.yearOne)}`;
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'cart-dialog';
  dialog.setAttribute('aria-labelledby', 'cart-title');
  dialog.innerHTML = `<div class="cart-panel"><div class="cart-heading"><div><p class="cart-kicker">Các gói đã chọn</p><h2 id="cart-title">Giỏ hàng</h2></div><button class="cart-close" type="button" aria-label="Đóng giỏ hàng">×</button></div><p class="cart-intro">Tổng hợp sản phẩm để gửi yêu cầu tư vấn đến DIGIgovt</p><p class="cart-empty">Giỏ hàng đang trống</p><ul class="cart-items" aria-live="polite"></ul><div class="cart-grand-total" hidden></div><div class="cart-footer"><button class="cart-clear" type="button">Xóa danh sách</button><button class="cart-continue" type="button">Điền vào form tư vấn</button></div></div>`;
  document.body.append(dialog);

  const headerActions = document.querySelector('.header-actions');
  if (headerActions) {
    const trigger = document.createElement('button');
    trigger.className = 'cart-trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', 'Mở giỏ hàng');
    trigger.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span>Giỏ hàng</span><span class="cart-count" aria-live="polite">0</span>`;
    headerActions.prepend(trigger);
    trigger.addEventListener('click', () => dialog.showModal());
    dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
  }

  function bundlePrice(id, tier) {
    const bundle = bundleDefs[id];
    return totals(bundleItem(id, bundle.products.map(() => tier))).yearOne;
  }
  function mountPricing() {
    const heading = document.querySelector('.hero-copy h1');
    if (!heading) return;
    const product = heading.textContent.toLowerCase().includes('neighbour') ? 'neighbourhood' : heading.textContent.toLowerCase().includes('land') ? 'land' : heading.textContent.toLowerCase().includes('house') ? 'house' : null;
    if (!product || !document.querySelector('#dang-ky')) return;
    const section = document.createElement('section');
    section.id = 'goi-dich-vu';
    section.className = 'pricing-section';
    section.innerHTML = `<div class="section-heading"><p>Các gói dịch vụ</p><h2>Chọn gói ${catalog[product].name}</h2><p>Giá triển khai một lần và bản quyền tính theo năm. Tổng năm đầu gồm phí triển khai và bản quyền năm đầu.</p></div><div class="plan-grid"></div>`;
    const grid = section.querySelector('.plan-grid');
    Object.entries(catalog[product].plans).forEach(([tier, plan]) => {
      const card = document.createElement('article');
      card.className = `plan-card plan-${tier}`;
      const scale = plan.scale ? `<p class="plan-scale">${plan.scale}</p>` : '<p class="plan-scale plan-scale-empty" aria-hidden="true"></p>';
      const fit = plan.fit ? `<p class="plan-fit">${plan.fit}</p>` : '<p class="plan-fit plan-fit-empty" aria-hidden="true"></p>';
      card.innerHTML = `<p class="plan-tier">${tier[0].toUpperCase()}${tier.slice(1)}</p><h3>${plan.name.split(' – ')[1]}</h3><div class="plan-price"><span>Triển khai</span><strong>${money(plan.deployment)}</strong><span>Bản quyền / năm</span><strong>${money(plan.license)}</strong><div><span>Tổng năm đầu</span><strong>${money(plan.deployment + plan.license)}</strong></div></div>${scale}<ul>${plan.features.map(feature => `<li>${feature}</li>`).join('')}</ul>${fit}<button class="cart-add plan-add" type="button" data-cart-product="${product}" data-cart-tier="${tier}">Thêm gói vào giỏ</button>`;
      grid.append(card);
    });
    document.querySelector('#dang-ky').before(section);
    const jump = document.createElement('a');
    jump.className = 'price-link';
    jump.href = '#goi-dich-vu';
    jump.textContent = 'Xem các gói dịch vụ';
    document.querySelector('.hero-copy')?.append(jump);
  }

  function mountBundles() {
    const products = document.querySelector('#products');
    if (!products || !document.body.classList.contains('products-page') || document.querySelector('#bundles')) return;
    const section = document.createElement('section');
    section.id = 'bundles';
    section.className = 'bundles-section';
    section.innerHTML = `<div class="section-heading"><p>Gói giải pháp kết hợp</p><h2>DIGI Duo và DIGI Complete</h2><p>Mỗi gói áp dụng cùng một hạng Basic, Professional hoặc Enterprise cho tất cả sản phẩm đi kèm.</p></div><div class="bundle-grid"></div><p class="bundle-note">Duo giảm phí trên sản phẩm thứ hai. Complete giảm trên tổng phí triển khai và bản quyền năm đầu.</p>`;
    const grid = section.querySelector('.bundle-grid');
    const bundleImages = { duo01: 'DIGIneighbourhood.png', duo02: 'DIGIland.png', duo03: 'DIGIneighbourhood.png', complete: 'DIGIhouse.png' };
    Object.entries(bundleDefs).forEach(([id, bundle]) => {
      const card = document.createElement('article');
      card.className = `bundle-card${id === 'complete' ? ' bundle-complete' : ''}`;
      card.dataset.bundleId = id;
      const tiers = ['basic', 'professional', 'enterprise'];
      const priceRows = tiers.map((tier, index) => `<li class="price-tier-${tier}${index === 0 ? ' is-selected' : ''}"><label class="bundle-price-row"><input class="bundle-tier" type="radio" name="bundle-tier-${id}" value="${tier}"${index === 0 ? ' checked' : ''}><span>${tier[0].toUpperCase()}${tier.slice(1)}</span><strong>${money(bundlePrice(id, tier))}</strong></label></li>`).join('');
      const productNames = bundle.products.map(product => `<strong>${catalog[product].name}</strong>`);
      const composition = productNames.length > 2 ? `${productNames.slice(0, -1).join(', ')} và ${productNames[productNames.length - 1]}` : productNames.join(' và ');
      const discounts = id === 'complete'
        ? '<div><span>Giảm phí triển khai</span><strong>12%</strong></div><div><span>Giảm bản quyền năm đầu</span><strong>10%</strong></div>'
        : '<div><span>Giảm phí triển khai</span><strong>8%</strong></div><div><span>Giảm bản quyền sản phẩm thứ hai</span><strong>5%</strong></div>';
      card.innerHTML = `<div class="bundle-visual"><img src="${bundleImages[id]}" alt="${bundle.name}" loading="lazy"></div><p class="plan-tier">${id === 'complete' ? 'Hệ sinh thái đầy đủ' : 'Gói kết hợp'}</p><h3>${bundle.name}</h3><p class="bundle-composition">Gồm ${composition}</p><div class="bundle-discount">${discounts}</div><div class="product-price-summary bundle-price-summary"><div class="product-price-lead"><span>Chỉ từ</span><strong>${money(bundlePrice(id, 'basic'), 'VNĐ')}</strong><small>cho năm đầu</small></div><ul class="bundle-tier-picker" role="radiogroup" aria-label="Chọn hạng áp dụng cho tất cả sản phẩm">${priceRows}</ul></div><button class="cart-add" type="button" data-cart-bundle="${id}">Thêm vào giỏ hàng</button>`;
      grid.append(card);
    });
    products.querySelector('.product-list')?.after(section);
  }

  function mountHomepagePrices() {
    document.querySelectorAll('.product-card').forEach(card => {
      const heading = card.querySelector('h3')?.textContent.trim().toLowerCase() || '';
      const product = heading.includes('neighbour') ? 'neighbourhood' : heading.includes('land') ? 'land' : heading.includes('house') ? 'house' : null;
      if (!product || card.querySelector('.product-price-summary')) return;
      const plans = Object.entries(catalog[product].plans);
      const startingPrice = plans[0][1].deployment + plans[0][1].license;
      const rows = plans.map(([tier, plan]) => `<li class="price-tier-${tier}"><span>${tier[0].toUpperCase()}${tier.slice(1)}</span><strong>${money(plan.deployment + plan.license)}</strong></li>`).join('');
      const prices = document.createElement('div');
      prices.className = 'product-price-summary';
      prices.innerHTML = `<div class="product-price-lead"><span>Chỉ từ</span><strong>${money(startingPrice, 'VNĐ')}</strong><small>cho năm đầu</small></div><ul>${rows}</ul><a href="${product === 'neighbourhood' ? 'digineighbourhood.html' : product === 'land' ? 'digiland.html' : 'digihouse.html'}#goi-dich-vu">Xem bảng giá chi tiết</a>`;
      const action = card.querySelector('.product-content > a');
      action?.before(prices);
      if (document.body.classList.contains('products-page') && action) {
        const actions = document.createElement('div');
        actions.className = 'product-actions';
        const addButton = document.createElement('button');
        addButton.className = 'cart-add';
        addButton.type = 'button';
        addButton.dataset.cartProduct = product;
        addButton.dataset.cartTier = 'basic';
        addButton.textContent = 'Thêm vào giỏ hàng';
        action.replaceWith(actions);
        actions.append(action, addButton);
      }
    });
  }

  function save() { try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch { /* Keep the cart available for this page view. */ } }
  function render() {
    const list = dialog.querySelector('.cart-items');
    list.replaceChildren();
    items.forEach(item => {
      const row = document.createElement('li');
      row.className = 'cart-row';
      const details = document.createElement('div');
      const title = document.createElement('strong');
      const breakdown = document.createElement('small');
      title.textContent = item.name;
      breakdown.textContent = formatBreakdown(item);
      details.append(title, breakdown);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'cart-remove';
      remove.dataset.cartRemove = item.id;
      remove.setAttribute('aria-label', `Xóa ${item.name} khỏi giỏ`);
      remove.textContent = 'Xóa';
      row.append(details, remove);
      list.append(row);
    });
    const empty = dialog.querySelector('.cart-empty');
    const grandTotal = dialog.querySelector('.cart-grand-total');
    const isEmpty = items.length === 0;
    empty.hidden = !isEmpty;
    list.hidden = isEmpty;
    dialog.querySelector('.cart-clear').hidden = isEmpty;
    dialog.querySelector('.cart-continue').disabled = isEmpty;
    grandTotal.hidden = isEmpty;
    if (!isEmpty) grandTotal.textContent = `Tổng ước tính năm đầu: ${money(items.reduce((sum, item) => sum + totals(item).yearOne, 0))}`;
    document.querySelectorAll('.cart-count').forEach(count => count.textContent = String(items.length));
    document.querySelectorAll('.bundle-card').forEach(updateBundleSelection);
  }
  function selectedBundle(card) {
    const id = card.dataset.bundleId;
    const bundle = bundleDefs[id];
    const tier = card.querySelector('.bundle-tier:checked').value;
    const tiers = bundle.products.map(() => tier);
    return bundleItem(id, tiers);
  }
  function updateBundleSelection(card) {
    card.querySelectorAll('.bundle-tier-picker > li').forEach(row => row.classList.toggle('is-selected', row.querySelector('.bundle-tier').checked));
  }
  function addItem(item, button) {
    if (!items.some(existing => existing.id === item.id)) items.push(item);
    save();
    render();
    if (button) {
      const label = button.textContent;
      button.textContent = 'Đã thêm';
      window.setTimeout(() => { button.textContent = label; }, 1200);
    }
  }

  dialog.querySelector('.cart-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.querySelector('.cart-clear').addEventListener('click', () => { items = []; save(); render(); });
  dialog.addEventListener('click', event => {
    const remove = event.target.closest('[data-cart-remove]');
    if (!remove) return;
    items = items.filter(item => item.id !== remove.dataset.cartRemove);
    save();
    render();
  });
  document.addEventListener('change', event => {
    if (event.target.matches('.bundle-tier')) updateBundleSelection(event.target.closest('.bundle-card'));
  });
  document.addEventListener('click', event => {
    const productButton = event.target.closest('[data-cart-product]');
    if (productButton) return addItem(productItem(productButton.dataset.cartProduct, productButton.dataset.cartTier), productButton);
    const bundleButton = event.target.closest('[data-cart-bundle]');
    if (bundleButton) return addItem(selectedBundle(bundleButton.closest('.bundle-card')), bundleButton);
    const addButton = event.target.closest('[data-cart-add]');
    if (addButton) {
      const [product, tier] = addButton.dataset.cartAdd.split(':');
      if (catalog[product]?.plans[tier]) addItem(productItem(product, tier), addButton);
    }
  });

  dialog.querySelector('.cart-continue').addEventListener('click', () => {
    if (!items.length) return;
    const summary = `Các gói quan tâm:\n${items.map(item => `- ${item.name}: ${formatBreakdown(item)}`).join('\n')}\nTổng ước tính năm đầu: ${money(items.reduce((sum, item) => sum + totals(item).yearOne, 0))}`;
    const form = document.querySelector('#contact form, #dang-ky form');
    const field = form?.querySelector('#message, #description, textarea');
    if (!form || !field) {
      try { sessionStorage.setItem('digigovt-pending-consultation', summary); } catch { /* Continue to the contact form. */ }
      window.location.href = 'index.html#contact';
      return;
    }
    field.value = field.value.trim() ? `${field.value.trim()}\n\n${summary}` : summary;
    if (items.length === 1 && items[0].type === 'product') {
      const select = form.querySelector('select');
      const product = catalog[items[0].components[0].product];
      if (select && Array.from(select.options).some(option => option.value === product.value)) select.value = product.value;
    }
    dialog.close();
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    field.focus({ preventScroll: true });
  });

  mountPricing();
  mountBundles();
  mountHomepagePrices();
  render();
  try {
    const pending = sessionStorage.getItem('digigovt-pending-consultation');
    const field = document.querySelector('#contact form #message');
    if (pending && field) { field.value = field.value.trim() ? `${field.value.trim()}\n\n${pending}` : pending; sessionStorage.removeItem('digigovt-pending-consultation'); }
  } catch { /* Form remains usable without cross-page prefilling. */ }
})();
