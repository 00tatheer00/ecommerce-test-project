/* ==========================================================================
   TechNova — Wishlist Module (localStorage Persistence)
   ========================================================================== */

const WISHLIST_STORAGE_KEY = 'technova_wishlist_v1';

function getWishlist() {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveWishlist(list) {
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(list));
  updateWishlistBadge();
  syncWishlistButtons();
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

function updateWishlistBadge() {
  const badge = document.getElementById('wishlistCount');
  if (!badge) return;
  const count = getWishlist().length;
  badge.textContent = count;
  badge.classList.toggle('is-empty', count === 0);
}

function syncWishlistButtons() {
  document.querySelectorAll('[data-wishlist-btn]').forEach((btn) => {
    const id = btn.dataset.wishlistBtn;
    const active = isInWishlist(id);
    btn.classList.toggle('is-active', active);
    const icon = btn.querySelector('i');
    if (icon) {
      icon.className = active ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
    }
  });
}

function toggleWishlist(productId) {
  const product = window.TECHNOVA_DATA.products.find((p) => p.id === productId);
  if (!product) return;

  let list = getWishlist();
  const exists = list.includes(productId);

  if (exists) {
    list = list.filter((id) => id !== productId);
    if (typeof window.showToast === 'function') {
      window.showToast(`Removed "${product.title}" from wishlist.`, 'info');
    }
  } else {
    list.push(productId);
    if (typeof window.showToast === 'function') {
      window.showToast(`Saved "${product.title}" to wishlist.`, 'success');
    }
  }

  saveWishlist(list);

  if (document.body.dataset.page === 'wishlist') {
    renderWishlistPage();
  }
}

function clearWishlist() {
  saveWishlist([]);
  renderWishlistPage();
  if (typeof window.showToast === 'function') {
    window.showToast('Wishlist cleared.', 'info');
  }
}

function renderWishlistPage() {
  const grid = document.getElementById('wishlistGrid');
  const emptyEl = document.getElementById('wishlistEmptyState');
  const clearBtn = document.getElementById('clearWishlistBtn');
  if (!grid || !emptyEl) return;

  const ids = getWishlist();
  const items = window.TECHNOVA_DATA.products.filter((p) => ids.includes(p.id));

  if (items.length === 0) {
    grid.innerHTML = '';
    emptyEl.style.display = 'block';
    if (clearBtn) clearBtn.style.display = 'none';
    return;
  }

  emptyEl.style.display = 'none';
  if (clearBtn) clearBtn.style.display = 'inline-flex';

  grid.innerHTML = items.map((p) => window.createProductCardHTML(p)).join('');
  window.bindProductCardEvents(grid);
  syncWishlistButtons();
}

document.addEventListener('DOMContentLoaded', () => {
  updateWishlistBadge();
  if (document.body.dataset.page === 'wishlist') {
    renderWishlistPage();
    const clearBtn = document.getElementById('clearWishlistBtn');
    clearBtn?.addEventListener('click', clearWishlist);
  }
});

window.TechNovaWishlist = {
  getWishlist,
  isInWishlist,
  toggleWishlist,
  clearWishlist,
  updateWishlistBadge,
  syncWishlistButtons
};
