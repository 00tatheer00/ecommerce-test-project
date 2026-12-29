/* ==========================================================================
   TechNova — Shopping Cart Module (localStorage Persistence)
   ========================================================================== */

const CART_STORAGE_KEY = 'technova_cart_v1';

function getCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function updateCartBadge() {
  const badge = document.getElementById('cartCount');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = count;
  badge.classList.toggle('is-empty', count === 0);
}

function addToCart(productId, qty = 1) {
  const product = window.TECHNOVA_DATA.products.find((p) => p.id === productId);
  if (!product) return;

  if (!product.inStock) {
    if (typeof window.showToast === 'function') {
      window.showToast('This demo item is currently marked out of stock.', 'info');
    }
    return;
  }

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty });
  }
  saveCart(cart);

  if (typeof window.showToast === 'function') {
    window.showToast(`Added "${product.title}" to your cart.`, 'success');
  }
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  renderCartPage();
  if (typeof window.showToast === 'function') {
    window.showToast('Item removed from cart.', 'info');
  }
}

function updateCartQty(productId, delta) {
  const cart = getCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart(cart);
  renderCartPage();
}

function clearCart() {
  saveCart([]);
  renderCartPage();
}

function renderCartPage() {
  const listEl = document.getElementById('cartItemsList');
  const layoutEl = document.getElementById('cartLayout');
  const emptyEl = document.getElementById('cartEmptyState');
  if (!listEl || !layoutEl || !emptyEl) return;

  const cart = getCart();
  const products = window.TECHNOVA_DATA.products;

  if (cart.length === 0) {
    layoutEl.style.display = 'none';
    emptyEl.style.display = 'block';
    return;
  }

  layoutEl.style.display = 'grid';
  emptyEl.style.display = 'none';

  let subtotal = 0;

  listEl.innerHTML = cart
    .map((item) => {
      const p = products.find((prod) => prod.id === item.id);
      if (!p) return '';
      const lineTotal = p.price * item.qty;
      subtotal += lineTotal;

      return `
        <article class="cart-item" data-id="${p.id}">
          <a href="product.html?id=${p.id}" class="cart-item__img">
            <img src="${p.images[0]}" alt="${p.title}" onerror="window.handleImgError(this)" />
          </a>
          <div>
            <span class="product-card__category">${p.category}</span>
            <h3 style="font-size:1.05rem; margin-bottom:4px;">
              <a href="product.html?id=${p.id}">${p.title}</a>
            </h3>
            <p class="text-muted" style="font-size:0.88rem;">Unit Price: ${window.formatPKR(p.price)}</p>
          </div>
          <div class="qty-selector">
            <button type="button" class="cart-qty-dec" data-id="${p.id}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" class="cart-qty-inc" data-id="${p.id}" aria-label="Increase quantity">+</button>
          </div>
          <div style="text-align:right; display:flex; flex-direction:column; align-items:flex-end; gap:8px;">
            <strong style="font-size:1.05rem;">${window.formatPKR(lineTotal)}</strong>
            <button type="button" class="cart-remove-btn text-muted" data-id="${p.id}" style="font-size:0.82rem; color:var(--danger);">
              <i class="fa-regular fa-trash-can"></i> Remove
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  const delivery = subtotal >= 150000 ? 0 : 500;
  const grandTotal = subtotal + delivery;

  const subtotalEl = document.getElementById('cartSubtotal');
  const deliveryEl = document.getElementById('cartDelivery');
  const totalEl = document.getElementById('cartGrandTotal');
  const modalTotalEl = document.getElementById('checkoutModalTotal');

  if (subtotalEl) subtotalEl.textContent = window.formatPKR(subtotal);
  if (deliveryEl) deliveryEl.textContent = delivery === 0 ? 'Free (Demo)' : window.formatPKR(delivery);
  if (totalEl) totalEl.textContent = window.formatPKR(grandTotal);
  if (modalTotalEl) modalTotalEl.textContent = window.formatPKR(grandTotal);

  listEl.querySelectorAll('.cart-qty-dec').forEach((btn) => {
    btn.addEventListener('click', () => updateCartQty(btn.dataset.id, -1));
  });
  listEl.querySelectorAll('.cart-qty-inc').forEach((btn) => {
    btn.addEventListener('click', () => updateCartQty(btn.dataset.id, 1));
  });
  listEl.querySelectorAll('.cart-remove-btn').forEach((btn) => {
    btn.addEventListener('click', () => removeFromCart(btn.dataset.id));
  });
}

function initCartModal() {
  const modal = document.getElementById('checkoutModal');
  const openBtn = document.getElementById('proceedCheckoutBtn');
  const closeBtn = document.getElementById('checkoutClose');
  const clearBtn = document.getElementById('clearCartAfterDemoBtn');
  const keepBtn = document.getElementById('keepShoppingBtn');

  if (!modal || !openBtn) return;

  openBtn.addEventListener('click', () => modal.classList.add('is-open'));
  closeBtn?.addEventListener('click', () => modal.classList.remove('is-open'));
  keepBtn?.addEventListener('click', () => modal.classList.remove('is-open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('is-open');
  });
  clearBtn?.addEventListener('click', () => {
    clearCart();
    modal.classList.remove('is-open');
    window.showToast('Demo cart cleared.', 'info');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartBadge();
  if (document.body.dataset.page === 'cart') {
    renderCartPage();
    initCartModal();
  }
});

window.TechNovaCart = {
  getCart,
  addToCart,
  removeFromCart,
  updateCartQty,
  clearCart,
  updateCartBadge
};
