'use strict';

const products = [
  { id: 'cloro-tapa', name: 'Cloro con tapa', size: '170 ml', image: '/assets/lanzamiento/cloro-con-tapa.webp', page: '/productos/cloro/#con-tapa' },
  { id: 'vinagre-tapa', name: 'Vinagre con tapa', size: '170 ml', image: '/assets/lanzamiento/vinagre-con-tapa.webp', page: '/productos/vinagre/#con-tapa' },
  { id: 'cloro', name: 'Cloro (Mediano)', size: '150 ml', image: '/assets/catalog/cloro.webp', page: '/productos/cloro/' },
  { id: 'vinagre', name: 'Vinagre (Mediano)', size: '150 ml', image: '/assets/catalog/vinagre.webp', page: '/productos/vinagre/' },
  { id: 'lavaplatos', name: 'Lavaplatos', size: '150 ml', image: '/assets/catalog/lavaplatos.webp', page: '/productos/lavaplatos/' },
  { id: 'vainilla', name: 'Vainilla', size: '90 ml', image: '/assets/catalog/vainilla.webp', page: '/productos/vainilla/' },
  { id: 'calzado', name: 'Líquido para Calzado', size: '90 ml', image: '/assets/catalog/calzado.webp', page: '/productos/calzado/' },
  { id: 'desinfectante', name: 'Desinfectante', size: '90 ml', image: '/assets/catalog/desinfectante.webp', page: '/productos/desinfectante/', available: false },
  { id: 'rinse150', name: 'Rinse (Mediano)', size: '150 ml', image: '/assets/catalog/rinse.webp', page: '/productos/rinse/' },
  { id: 'rinse90', name: 'Rinse (Pequeño)', size: '90 ml', image: '/assets/catalog/rinse.webp', page: '/productos/rinse/' },
  { id: 'shampoo150', name: 'Shampoo (Mediano)', size: '150 ml', image: '/assets/catalog/shampoo.webp', page: '/productos/shampoo/' },
  { id: 'shampoo90', name: 'Shampoo (Pequeño)', size: '90 ml', image: '/assets/catalog/shampoo.webp', page: '/productos/shampoo/' }
];

const categoryFor = product => ['cloro', 'cloro-tapa', 'lavaplatos', 'desinfectante', 'calzado'].includes(product.id) ? 'limpieza' : /^(shampoo|rinse)/.test(product.id) ? 'personal' : 'otros';
const quantities = Object.fromEntries(products.map(product => [product.id, 0]));
// Keep only product selections in this tab. Customer contact details are never stored.
try {
  const saved = JSON.parse(sessionStorage.getItem('bonaplus-selection-v1') || '{}');
  products.forEach(product => { quantities[product.id] = product.available === false ? 0 : normalizeQuantity(saved[product.id]); });
} catch { /* The catalog also works when browser storage is unavailable. */ }
const grid = document.getElementById('productGrid');
const summary = document.getElementById('cartSummary');
const cartPanel = document.getElementById('cartPanel');
const sendButton = document.getElementById('sendOrder');
const orderModal = document.getElementById('orderModal');
const orderForm = document.getElementById('orderForm');
const modalClose = orderModal?.querySelector('.modal-close');
const orderNotice = document.getElementById('orderNotice');

function selectedProducts() {
  return products.filter(product => product.available !== false && quantities[product.id] > 0);
}
function normalizeQuantity(value) {
  const amount = Number(value);
  return Number.isFinite(amount) ? Math.min(999999, Math.max(0, Math.trunc(amount))) : 0;
}
function updateCart(editingInput = null) {
  const selected = selectedProducts();
  const total = selected.reduce((sum, product) => sum + quantities[product.id], 0);
  if (summary) summary.textContent = selected.length
    ? `${selected.length} producto${selected.length === 1 ? '' : 's'} · ${total} caja${total === 1 ? '' : 's'}`
    : 'Elige productos para comenzar.';
  if (sendButton) sendButton.disabled = selected.length === 0;
  cartPanel?.classList.toggle('has-items', selected.length > 0);
  if (cartPanel) cartPanel.hidden = !selected.length;
  document.body.classList.toggle('has-order', selected.length > 0);
  try { sessionStorage.setItem('bonaplus-selection-v1', JSON.stringify(quantities)); } catch { /* Optional tab-local persistence. */ }
  if (orderNotice) orderNotice.textContent = total > 0 && total < 400
    ? `Tu selección suma ${total} caja${total === 1 ? '' : 's'}. Los pedidos habituales son de aproximadamente 400 cajas o más; nuestro equipo confirmará las condiciones aplicables.`
    : total >= 400
      ? `Tu selección suma ${total} cajas. El volumen está dentro del rango habitual de pedidos al por mayor.` : '';
  products.forEach(product => {
    const amount = quantities[product.id];
    const input = document.getElementById(`qty-${product.id}`);
    if (input && input !== editingInput) input.value = String(amount);
    document.getElementById(`card-${product.id}`)?.classList.toggle('is-selected', amount > 0);
    if (amount > 0) {
      const controls = document.getElementById(`controls-${product.id}`);
      if (controls) controls.hidden = false;
    }
    const minus = grid?.querySelector(`button[data-action="minus"][data-id="${product.id}"]`);
    if (minus) minus.disabled = amount === 0;
    const button = grid?.querySelector(`button[data-action="toggle"][data-id="${product.id}"]`);
    if (button) {
      button.textContent = amount > 0 ? `${amount.toLocaleString('es-DO')} ${amount === 1 ? 'caja' : 'cajas'} en tu pedido` : 'Añadir al pedido';
      if (amount > 0) button.setAttribute('aria-expanded', 'true');
      button.setAttribute('aria-label', amount > 0 ? `Editar cantidad de ${product.name}` : `Añadir ${product.name} al pedido`);
    }
  });
}
function openControls(id, button) {
  const product = products.find(item => item.id === id);
  if (product?.available === false) return;
  const controls = document.getElementById(`controls-${id}`);
  if (!controls || !button) return;
  controls.hidden = false;
  button.setAttribute('aria-expanded', 'true');
  if (quantities[id] === 0) quantities[id] = 1;
  updateCart();
  const input = document.getElementById(`qty-${id}`);
  input?.focus({ preventScroll: true });
  input?.select();
}
grid?.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const { id, action } = button.dataset;
  if (!id || !action || !(id in quantities)) return;
  if (action === 'toggle') { openControls(id, button); return; }
  if (action === 'plus') quantities[id] = normalizeQuantity(quantities[id] + 1);
  if (action === 'minus') quantities[id] = normalizeQuantity(quantities[id] - 1);
  if (action === 'add100') quantities[id] = normalizeQuantity(quantities[id] + 100);
  updateCart();
});
function readQuantity(event) {
  const input = event.target.closest('input[data-quantity]');
  if (!input || !(input.dataset.quantity in quantities)) return;
  quantities[input.dataset.quantity] = normalizeQuantity(input.value);
  if (event.type !== 'input') input.value = String(quantities[input.dataset.quantity]);
  updateCart(event.type === 'input' ? input : null);
}
grid?.addEventListener('input', readQuantity);
grid?.addEventListener('change', readQuantity);
grid?.addEventListener('focusout', readQuantity);

function openOrderModal() {
  if (!orderModal || !selectedProducts().length) return;
  if (typeof orderModal.showModal === 'function') orderModal.showModal();
  else orderModal.setAttribute('open', '');
  renderOrderReview();
  document.body.classList.add('modal-open');
  window.setTimeout(() => document.getElementById('customerName')?.focus(), 0);
}
function closeOrderModal() {
  if (!orderModal) return;
  if (typeof orderModal.close === 'function' && orderModal.open) orderModal.close();
  else orderModal.removeAttribute('open');
  document.body.classList.remove('modal-open');
  if (selectedProducts().length) sendButton?.focus();
  else document.getElementById('productSearch')?.focus({ preventScroll: true });
}
sendButton?.addEventListener('click', openOrderModal);
modalClose?.addEventListener('click', closeOrderModal);
orderModal?.addEventListener('cancel', event => { event.preventDefault(); closeOrderModal(); });
orderModal?.addEventListener('click', event => {
  if (event.target !== orderModal) return;
  const bounds = orderModal.getBoundingClientRect();
  const inside = event.clientX >= bounds.left && event.clientX <= bounds.right && event.clientY >= bounds.top && event.clientY <= bounds.bottom;
  if (!inside) closeOrderModal();
});
orderForm?.addEventListener('submit', event => {
  event.preventDefault();
  if (!orderForm.reportValidity()) return;
  const selected = selectedProducts();
  if (!selected.length) { closeOrderModal(); return; }
  const lines = selected.map(product => `• ${product.name} (${product.size}): ${quantities[product.id]} caja${quantities[product.id] === 1 ? '' : 's'}`);
  const total = selected.reduce((sum, product) => sum + quantities[product.id], 0);
  const name = document.getElementById('customerName')?.value.trim() || '';
  const business = document.getElementById('businessName')?.value.trim() || '';
  const phone = document.getElementById('customerPhone')?.value.trim() || '';
  const city = document.getElementById('customerCity')?.value.trim() || '';
  const notes = document.getElementById('customerNotes')?.value.trim() || '';
  const text = `Hola Bonaplus, quiero solicitar una cotización para un pedido al por mayor.\n\nDATOS DEL CLIENTE\nNombre: ${name}\nNegocio: ${business || 'No indicado'}\nTeléfono: ${phone}\nProvincia/Ciudad: ${city}\n\nPRODUCTOS\n${lines.join('\n')}\n\nTotal aproximado: ${total} caja${total === 1 ? '' : 's'}\nComentarios: ${notes || 'Ninguno'}\n\nPor favor, ayúdenme a coordinar precios, disponibilidad y envío.`;
  window.open(`https://wa.me/18093791396?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  closeOrderModal();
});


updateCart();
const requestedProductId = new URLSearchParams(window.location.search).get('producto');
if (requestedProductId && requestedProductId in quantities) {
  const requestedProduct = products.find(product => product.id === requestedProductId);
  if (requestedProduct?.available !== false) {
    const requestedButton = grid?.querySelector(`button[data-action="toggle"][data-id="${requestedProductId}"]`);
    openControls(requestedProductId, requestedButton);
  }
}
// Filter existing cards so quantities and expanded controls survive category changes.
let activeFilter = 'all';
const searchInput = document.getElementById('productSearch');
const filterButtons = document.querySelectorAll('[data-filter]');
function searchTerms(value) {
  return value.toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .match(/[a-z]+|\d+/g) || [];
}
function matchesCatalogSearch(product, terms) {
  const words = searchTerms(`${product.name} ${product.size}`);
  return terms.every(term => /^\d+$/.test(term)
    ? words.includes(term)
    : words.some(word => word.includes(term)));
}
function filterProducts() {
  const terms = searchTerms(searchInput?.value || '');
  let count = 0;
  products.forEach(product => {
    const visible = (activeFilter === 'all' || categoryFor(product) === activeFilter) && matchesCatalogSearch(product, terms);
    const card = document.getElementById(`card-${product.id}`);
    if (card) card.hidden = !visible;
    if (visible) count++;
  });
  const empty = document.getElementById('emptyCatalog');
  if (empty) empty.hidden = count > 0;
  const status = document.getElementById('filterStatus');
  if (status) status.textContent = `${count} ${count === 1 ? 'presentación' : 'presentaciones'} en esta vista.`;
}
filterButtons.forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  filterButtons.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
  filterProducts();
}));
searchInput?.addEventListener('input', filterProducts);
function resetCatalogFilters() {
  activeFilter = 'all';
  if (searchInput) searchInput.value = '';
  filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === 'all')));
  filterProducts();
}
document.getElementById('resetFilters')?.addEventListener('click', () => {
  resetCatalogFilters();
  searchInput?.focus();
});
filterProducts();

function renderOrderReview() {
  const review = document.getElementById('orderReview');
  if (!review) return;
  review.innerHTML = selectedProducts().map(product => `<div class="order-review-row"><span>${product.name}<small>${product.size}</small></span><div class="review-quantity"><input type="number" min="0" max="999999" step="1" inputmode="numeric" data-review-quantity="${product.id}" value="${quantities[product.id]}" aria-label="Cajas de ${product.name} en el resumen"><span>cajas</span></div><button type="button" class="remove-item" data-remove="${product.id}" aria-label="Quitar ${product.name} del pedido">×</button></div>`).join('');
}
function readReviewQuantity(event) {
  const input = event.target.closest('[data-review-quantity]');
  if (!input || !(input.dataset.reviewQuantity in quantities)) return;
  quantities[input.dataset.reviewQuantity] = normalizeQuantity(input.value);
  if (event.type !== 'input') input.value = String(quantities[input.dataset.reviewQuantity]);
  updateCart();
  if (event.type === 'input') return;
  if (!selectedProducts().length) closeOrderModal();
  else if (input.value === '0') renderOrderReview();
}
['input', 'change', 'focusout'].forEach(type => document.getElementById('orderReview')?.addEventListener(type, readReviewQuantity));
document.getElementById('orderReview')?.addEventListener('click', event => {
  const button = event.target.closest('[data-remove]');
  if (!button || !(button.dataset.remove in quantities)) return;
  quantities[button.dataset.remove] = 0;
  updateCart();
  if (!selectedProducts().length) closeOrderModal();
  else { renderOrderReview(); document.querySelector('[data-review-quantity]')?.focus(); }
});

// === 2026-09-21 premium 3D interaction system ===
function initPremium3D() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reducedMotion || !finePointer) return;

  document.documentElement.classList.add('has-3d-motion');

  const campaign = document.querySelector('.campaign');
  let campaignFrame = 0;
  campaign?.addEventListener('pointermove', event => {
    const rect = campaign.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    cancelAnimationFrame(campaignFrame);
    campaignFrame = requestAnimationFrame(() => {
      campaign.style.setProperty('--ambient-x', (x * 100).toFixed(1) + '%');
      campaign.style.setProperty('--ambient-y', (y * 100).toFixed(1) + '%');
    });
  }, { passive: true });

  const targets = document.querySelectorAll(
    '.product-card:not(.is-unavailable), .world-card, .collection-photo, .campaign-art, .inner-page .hero-visual'
  );

  targets.forEach(target => {
    let frame = 0;
    const intensity = target.matches('.product-card') ? 7
      : target.matches('.campaign-art') ? 4
      : target.matches('.inner-page .hero-visual') ? 4.5
      : 5;

    const applyTilt = event => {
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
      const rx = (0.5 - y) * intensity;
      const ry = (x - 0.5) * intensity * 1.25;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        target.style.setProperty('--rx', rx.toFixed(2) + 'deg');
        target.style.setProperty('--ry', ry.toFixed(2) + 'deg');
        target.style.setProperty('--spot-x', (x * 100).toFixed(1) + '%');
        target.style.setProperty('--spot-y', (y * 100).toFixed(1) + '%');
      });
    };

    const resetTilt = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        target.style.setProperty('--rx', '0deg');
        target.style.setProperty('--ry', '0deg');
        target.style.setProperty('--spot-x', '50%');
        target.style.setProperty('--spot-y', '35%');
      });
    };

    target.addEventListener('pointermove', applyTilt, { passive: true });
    target.addEventListener('pointerleave', resetTilt, { passive: true });
    target.addEventListener('pointercancel', resetTilt, { passive: true });
  });
}
initPremium3D();

// === 2026-09-21 flagship navigation and reveal system ===
function initFlagshipExperience() {
  const root = document.documentElement;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Keep the header navigation synchronized with the section currently in view.
  const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
  const sectionMap = new Map();
  navLinks.forEach(link => {
    const id = link.getAttribute('href')?.slice(1);
    const section = id ? document.getElementById(id) : null;
    if (section) sectionMap.set(section, link);
  });

  if ('IntersectionObserver' in window && sectionMap.size) {
    const activeObserver = new IntersectionObserver(entries => {
      const candidates = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (!candidates.length) return;
      const activeLink = sectionMap.get(candidates[0].target);
      navLinks.forEach(link => {
        const active = link === activeLink;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }, { rootMargin: '-28% 0px -58% 0px', threshold: [0, .08, .2, .45] });

    sectionMap.forEach((_, section) => activeObserver.observe(section));
  }

  // Reveal complete scenes instead of animating every line of copy.
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const sceneSelectors = [
      '.manifesto', '.worlds', '.products', '.origin', '.buying', '.faq', '.closing'
    ];
    const scenes = [...document.querySelectorAll(sceneSelectors.join(','))];

    const childrenByScene = [
      '.manifesto-grid, .brand-facts',
      '.editorial-heading, .world-grid',
      '.catalog-heading, .catalog-toolbar, .product-grid, .catalog-footnote',
      '.origin-image, .origin-copy',
      '.buying-intro, .buying-steps',
      '.faq > div, .faq-list',
      '.closing-row'
    ];

    scenes.forEach((scene, index) => {
      const rect = scene.getBoundingClientRect();
      if (rect.top < window.innerHeight * .86) return;
      scene.classList.add('premium-reveal');
      scene.querySelectorAll(childrenByScene[index] || ':scope > *').forEach(child => {
        child.classList.add('premium-reveal-child');
      });
    });

    const revealScenes = [...document.querySelectorAll('.premium-reveal')];
    if (revealScenes.length) {
      root.classList.add('has-premium-reveal');
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
      revealScenes.forEach(scene => revealObserver.observe(scene));
    }
  }


}
initFlagshipExperience();

document.querySelectorAll('[data-launch-product]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const id = link.dataset.launchProduct;
    const card = document.getElementById('card-' + id);
    if (card?.hidden) resetCatalogFilters();
    openControls(id, card?.querySelector('[data-action="toggle"]'));
  });
});

const studio = document.querySelector('.box-studio');
if (studio) {
  const scene = studio.querySelector('.pack-scene');
  const order = studio.querySelector('#studio-order');
  let angle = -22;
  let drag = null;

  function rotate(value) {
    angle = value;
    scene.style.setProperty('--angle', angle + 'deg');
  }

  studio.querySelectorAll('[data-pack]').forEach(button => {
    button.addEventListener('click', () => {
      const name = button.dataset.pack;
      studio.dataset.product = name;
      studio.querySelectorAll('[data-pack]').forEach(choice => {
        choice.setAttribute('aria-pressed', String(choice === button));
      });
      studio.querySelector('#studio-product').textContent = name + ' con tapa.';
      scene.setAttribute('aria-label', 'Vista tridimensional de la caja de ' + name);
      order.dataset.launchProduct = name + '-tapa';
      order.href = '#card-' + name + '-tapa';
      order.textContent = 'Elegir ' + name + ' para mi pedido';
      rotate(-22);
    });
  });

  studio.querySelectorAll('[data-turn]').forEach(button => {
    button.addEventListener('click', () => rotate(angle + Number(button.dataset.turn)));
  });
  scene.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, angle };
    scene.setPointerCapture(event.pointerId);
  });
  scene.addEventListener('pointermove', event => {
    if (drag?.id === event.pointerId) rotate(drag.angle + (event.clientX - drag.x) * .7);
  });
  scene.addEventListener('lostpointercapture', () => { drag = null; });
}
