(() => {
  const catalog = {
    neighbourhood: { name: 'DIGIneighbourhood', value: 'DIGIneighbour' },
    land: { name: 'DIGIland', value: 'DIGIland' },
    house: { name: 'DIGIhouse', value: 'DIGIhouse' },
  };
  const storageKey = 'digigovt-consultation-cart';
  let items = [];
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    items = Array.isArray(saved) ? saved.filter(id => catalog[id]) : [];
  } catch {
    items = [];
  }

  const dialog = document.createElement('dialog');
  dialog.className = 'cart-dialog';
  dialog.setAttribute('aria-labelledby', 'cart-title');
  dialog.innerHTML = `
    <div class="cart-panel">
      <div class="cart-heading">
        <div>
          <p class="cart-kicker">Danh sách quan tâm</p>
          <h2 id="cart-title">Giỏ tư vấn</h2>
        </div>
        <button class="cart-close" type="button" aria-label="Đóng giỏ tư vấn">×</button>
      </div>
      <p class="cart-intro">Gom các giải pháp bạn muốn trao đổi với DIGIgovt</p>
      <p class="cart-empty">Giỏ tư vấn đang trống</p>
      <ul class="cart-items" aria-live="polite"></ul>
      <div class="cart-footer">
        <button class="cart-clear" type="button">Xóa danh sách</button>
        <button class="cart-continue" type="button">Điền vào form tư vấn</button>
      </div>
    </div>`;
  document.body.append(dialog);

  const headerActions = document.querySelector('.header-actions');
  if (headerActions) {
    const trigger = document.createElement('button');
    trigger.className = 'cart-trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', 'Mở giỏ tư vấn');
    trigger.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span>Giỏ tư vấn</span><span class="cart-count" aria-live="polite">0</span>`;
    headerActions.prepend(trigger);
    trigger.addEventListener('click', () => dialog.showModal());
    dialog.addEventListener('close', () => trigger.focus({ preventScroll: true }));
  }

  document.querySelectorAll('.product-card').forEach(card => {
    const heading = card.querySelector('h3')?.textContent.trim().toLowerCase();
    const id = heading?.includes('neighbour') ? 'neighbourhood' : heading?.includes('land') ? 'land' : heading?.includes('house') ? 'house' : null;
    const action = card.querySelector('.product-content > a');
    if (id && action) addButton(id, action.parentElement, action);
  });

  const heroHeading = document.querySelector('.hero-copy h1');
  if (heroHeading) {
    const name = heroHeading.textContent.trim().toLowerCase();
    const id = name.includes('neighbour') ? 'neighbourhood' : name.includes('land') ? 'land' : name.includes('house') ? 'house' : null;
    const action = document.querySelector('.hero-copy .primary-link');
    if (id && action) addButton(id, action.parentElement, action);
  }

  function addButton(id, parent, reference) {
    const button = document.createElement('button');
    button.className = 'cart-add';
    button.type = 'button';
    button.dataset.cartAdd = id;
    button.textContent = 'Thêm vào giỏ';
    if (reference?.parentElement?.classList.contains('product-actions')) {
      reference.parentElement.append(button);
    } else if (reference) {
      const group = document.createElement('div');
      group.className = 'product-actions';
      reference.before(group);
      group.append(reference, button);
    } else {
      parent.append(button);
    }
  }

  const closeButton = dialog.querySelector('.cart-close');
  const clearButton = dialog.querySelector('.cart-clear');
  const continueButton = dialog.querySelector('.cart-continue');
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  clearButton.addEventListener('click', () => { items = []; save(); render(); });
  continueButton.addEventListener('click', () => {
    const form = document.querySelector('#contact form, #dang-ky form');
    const field = form?.querySelector('#message, #description, textarea');
    if (!items.length) return;
    const summary = `Các giải pháp quan tâm:\n${items.map(id => `- ${catalog[id].name}`).join('\n')}`;
    if (!form || !field) {
      try { sessionStorage.setItem('digigovt-pending-consultation', summary); } catch { /* Continue to the form even if storage is unavailable. */ }
      window.location.href = 'index.html#contact';
      return;
    }
    field.value = field.value.trim() ? `${field.value.trim()}\n\n${summary}` : summary;
    const select = form.querySelector('select');
    if (items.length === 1 && select && Array.from(select.options).some(option => option.value === catalog[items[0]].value)) {
      select.value = catalog[items[0]].value;
    }
    dialog.close();
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    field.focus({ preventScroll: true });
  });

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-cart-add]');
    if (!button) return;
    const id = button.dataset.cartAdd;
    if (!catalog[id]) return;
    if (!items.includes(id)) items.push(id);
    save();
    render();
    button.textContent = 'Đã thêm';
    window.setTimeout(() => { button.textContent = 'Thêm vào giỏ'; }, 1200);
  });

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(items)); } catch { /* Cart remains usable for this page view. */ }
  }

  function render() {
    const list = dialog.querySelector('.cart-items');
    const empty = dialog.querySelector('.cart-empty');
    list.replaceChildren();
    items.forEach(id => {
      const row = document.createElement('li');
      const name = document.createElement('span');
      const remove = document.createElement('button');
      name.textContent = catalog[id].name;
      remove.type = 'button';
      remove.className = 'cart-remove';
      remove.dataset.cartRemove = id;
      remove.setAttribute('aria-label', `Xóa ${catalog[id].name} khỏi giỏ`);
      remove.textContent = 'Xóa';
      row.append(name, remove);
      list.append(row);
    });
    empty.hidden = items.length > 0;
    list.hidden = items.length === 0;
    clearButton.hidden = items.length === 0;
    continueButton.disabled = items.length === 0;
    document.querySelectorAll('.cart-count').forEach(count => count.textContent = String(items.length));
  }

  dialog.addEventListener('click', event => {
    const button = event.target.closest('[data-cart-remove]');
    if (!button) return;
    items = items.filter(id => id !== button.dataset.cartRemove);
    save();
    render();
  });
  render();
  try {
    const pending = sessionStorage.getItem('digigovt-pending-consultation');
    const form = document.querySelector('#contact form');
    const field = form?.querySelector('#message, textarea');
    if (pending && field) {
      field.value = field.value.trim() ? `${field.value.trim()}\n\n${pending}` : pending;
      sessionStorage.removeItem('digigovt-pending-consultation');
    }
  } catch { /* The form remains available without cross-page prefilling. */ }
})();
