/* ==========================================================================
   TechNova — Core Global UI, Shared Components & Home/Categories Rendering
   ========================================================================== */

window.formatPKR = function (amount) {
  return `PKR ${Number(amount).toLocaleString('en-PK')}`;
};

window.renderStars = function (rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.4;
  let html = '';
  for (let i = 0; i < 5; i++) {
    if (i < full) {
      html += '<i class="fa-solid fa-star"></i>';
    } else if (i === full && half) {
      html += '<i class="fa-solid fa-star-half-stroke"></i>';
    } else {
      html += '<i class="fa-regular fa-star"></i>';
    }
  }
  return html;
};

window.handleImgError = function (img) {
  if (img.dataset.fallbackApplied) return;
  img.dataset.fallbackApplied = 'true';
  img.src = 'assets/images/hero/hero-setup.jpg';
};

window.showToast = function (message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  const iconClass =
    type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-info';

  toast.innerHTML = `
    <i class="${iconClass} toast__icon"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
};

window.createProductCardHTML = function (p) {
  const inWish = window.TechNovaWishlist?.isInWishlist(p.id);
  return `
    <article class="product-card">
      <div class="product-card__media">
        <div class="product-card__badges">
          ${p.discount ? `<span class="badge badge--discount">-${p.discount}%</span>` : ''}
          ${!p.inStock ? '<span class="badge badge--out">Out of Stock</span>' : ''}
        </div>
        <div class="product-card__actions-top">
          <button type="button" class="card-action-btn ${inWish ? 'is-active' : ''}" data-wishlist-btn="${p.id}" aria-label="Toggle wishlist for ${p.title}">
            <i class="${inWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
          <button type="button" class="card-action-btn" data-quickview-btn="${p.id}" aria-label="Quick view ${p.title}">
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>
        <a href="product.html?id=${p.id}" style="width:100%; height:100%; display:flex; align-items:center; justify-content:center;">
          <img src="${p.images[0]}" alt="${p.title}" class="product-card__img" loading="lazy" onerror="window.handleImgError(this)" />
        </a>
      </div>

      <div class="product-card__body">
        <span class="product-card__category">${p.category}</span>
        <h3 class="product-card__title">
          <a href="product.html?id=${p.id}">${p.title}</a>
        </h3>
        <div class="product-card__rating">
          <span class="stars">${window.renderStars(p.rating)}</span>
          <span>(${p.reviewsCount})</span>
        </div>
        <div class="product-card__pricing">
          <span class="price-current">${window.formatPKR(p.price)}</span>
          ${p.originalPrice ? `<span class="price-original">${window.formatPKR(p.originalPrice)}</span>` : ''}
        </div>
        <div class="product-card__footer">
          <button type="button" class="btn btn--primary btn--sm" data-addcart-btn="${p.id}" ${!p.inStock ? 'disabled style="opacity:0.6; cursor:not-allowed;"' : ''}>
            <i class="fa-solid fa-bag-shopping"></i> Add to Cart
          </button>
          <a href="product.html?id=${p.id}" class="btn btn--secondary btn--sm" aria-label="View details for ${p.title}">
            Details
          </a>
        </div>
      </div>
    </article>
  `;
};

window.openQuickView = function (productId) {
  const modal = document.getElementById('quickViewModal');
  const content = document.getElementById('quickViewContent');
  const p = window.TECHNOVA_DATA.products.find((item) => item.id === productId);
  if (!modal || !content || !p) return;

  content.innerHTML = `
    <div class="quick-view__media">
      <img src="${p.images[0]}" alt="${p.title}" onerror="window.handleImgError(this)" />
    </div>
    <div class="quick-view__info">
      <span class="product-card__category">${p.brand} &bull; ${p.category}</span>
      <h2 id="qvTitle" style="font-size:1.45rem;">${p.title}</h2>
      <div class="product-card__rating">
        <span class="stars">${window.renderStars(p.rating)}</span>
        <span>${p.rating} (${p.reviewsCount} sample reviews)</span>
      </div>
      <div class="product-card__pricing">
        <span class="price-current" style="font-size:1.4rem;">${window.formatPKR(p.price)}</span>
        <span class="price-original">${window.formatPKR(p.originalPrice)}</span>
        <span class="badge badge--discount">-${p.discount}%</span>
      </div>
      <p class="text-muted" style="font-size:0.92rem; line-height:1.6;">${p.description}</p>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:auto; padding-top:12px;">
        <button type="button" class="btn btn--primary" id="qvAddCart" ${!p.inStock ? 'disabled style="opacity:0.6;"' : ''}>
          <i class="fa-solid fa-bag-shopping"></i> Add to Cart
        </button>
        <a href="product.html?id=${p.id}" class="btn btn--secondary">View Full Details</a>
      </div>
    </div>
  `;

  modal.classList.add('is-open');
  document.getElementById('qvAddCart')?.addEventListener('click', () => {
    window.TechNovaCart.addToCart(p.id, 1);
    modal.classList.remove('is-open');
  });
};

window.bindProductCardEvents = function (root = document) {
  root.querySelectorAll('[data-addcart-btn]').forEach((btn) => {
    btn.addEventListener('click', () => window.TechNovaCart.addToCart(btn.dataset.addcartBtn, 1));
  });
  root.querySelectorAll('[data-wishlist-btn]').forEach((btn) => {
    btn.addEventListener('click', () => window.TechNovaWishlist.toggleWishlist(btn.dataset.wishlistBtn));
  });
  root.querySelectorAll('[data-quickview-btn]').forEach((btn) => {
    btn.addEventListener('click', () => window.openQuickView(btn.dataset.quickviewBtn));
  });
};

function renderCategoriesGrid(targetId) {
  const el = document.getElementById(targetId);
  if (!el) return;

  el.innerHTML = window.TECHNOVA_DATA.categories
    .map(
      (c, idx) => `
    <a href="shop.html?category=${c.id}" class="category-card reveal reveal-delay-${(idx % 4) + 1}">
      <div class="category-card__media ${c.isCover ? 'category-card__media--cover' : ''}">
        <img src="${c.image}" alt="${c.name}" loading="lazy" onerror="window.handleImgError(this)" />
      </div>
      <h3 class="category-card__title">${c.name}</h3>
      <p class="category-card__desc">${c.description}</p>
      <span class="category-card__link">Explore <i class="fa-solid fa-arrow-right"></i></span>
    </a>
  `
    )
    .join('');
}

function initHeroSpotlight() {
  const tabsWrap = document.getElementById('heroSpotlightTabs');
  const imgEl = document.getElementById('heroSpotlightImg');
  const badgeEl = document.getElementById('heroSpotlightBadge');
  const titleEl = document.getElementById('heroSpotlightTitle');
  const priceEl = document.getElementById('heroSpotlightPrice');
  const addBtn = document.getElementById('heroSpotlightAddBtn');
  const linkEl = document.getElementById('heroSpotlightLink');
  if (!tabsWrap || !imgEl) return;

  let activeId = 'apple-macbook-air-m1';

  const setSpotlight = (id) => {
    const p = window.TECHNOVA_DATA.products.find((item) => item.id === id);
    if (!p) return;
    activeId = p.id;
    imgEl.src = p.images[0];
    imgEl.alt = p.title;
    if (badgeEl) badgeEl.textContent = `-${p.discount}% Demo Deal`;
    if (titleEl) titleEl.textContent = p.title;
    if (priceEl) priceEl.textContent = window.formatPKR(p.price);
    if (linkEl) linkEl.href = `product.html?id=${p.id}`;
  };

  tabsWrap.querySelectorAll('.hero-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      tabsWrap.querySelectorAll('.hero-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      setSpotlight(tab.dataset.heroId);
    });
  });

  addBtn?.addEventListener('click', () => {
    window.TechNovaCart?.addToCart(activeId, 1);
  });
}

function renderHomePage() {
  initHeroSpotlight();
  renderCategoriesGrid('homeCategoriesGrid');

  const trendingGrid = document.getElementById('trendingProductsGrid');
  if (trendingGrid) {
    const trending = window.TECHNOVA_DATA.products.filter((p) => p.isTrending).slice(0, 8);
    trendingGrid.innerHTML = trending.map((p) => window.createProductCardHTML(p)).join('');
    window.bindProductCardEvents(trendingGrid);
  }

  const bestGrid = document.getElementById('bestSellersGrid');
  if (bestGrid) {
    const best = window.TECHNOVA_DATA.products.filter((p) => p.isBestSeller).slice(0, 4);
    bestGrid.innerHTML = best
      .map(
        (p) => `
      <article class="bestseller-card reveal">
        <a href="product.html?id=${p.id}" class="bestseller-card__media">
          <img src="${p.images[0]}" alt="${p.title}" loading="lazy" onerror="window.handleImgError(this)" />
        </a>
        <div class="bestseller-card__info">
          <span class="product-card__category">${p.brand} &bull; ${p.category}</span>
          <h3 style="font-size:1.1rem;"><a href="product.html?id=${p.id}">${p.title}</a></h3>
          <div class="product-card__rating" style="margin-bottom:4px;">
            <span class="stars">${window.renderStars(p.rating)}</span>
            <span>(${p.reviewsCount})</span>
          </div>
          <div class="product-card__pricing" style="margin-bottom:8px;">
            <span class="price-current">${window.formatPKR(p.price)}</span>
            <span class="price-original">${window.formatPKR(p.originalPrice)}</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn--primary btn--sm" data-addcart-btn="${p.id}">Add to Cart</button>
            <a href="product.html?id=${p.id}" class="btn btn--secondary btn--sm">View Item</a>
          </div>
        </div>
      </article>
    `
      )
      .join('');
    window.bindProductCardEvents(bestGrid);
  }

  // Testimonials Slider (2 cards per slide)
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  const items = window.TECHNOVA_DATA.testimonials;

  if (track && dotsWrap) {
    const slides = [];
    for (let i = 0; i < items.length; i += 2) {
      slides.push(items.slice(i, i + 2));
    }

    track.innerHTML = slides
      .map(
        (pair) => `
      <div class="testimonial-slide">
        ${pair
          .map(
            (t) => `
          <article class="testimonial-card">
            <div class="testimonial-card__header">
              <img src="${t.avatar}" alt="${t.name}" class="testimonial-card__avatar" loading="lazy" onerror="window.handleImgError(this)" />
              <div>
                <h3 style="font-size:1rem;">${t.name}</h3>
                <span class="text-muted" style="font-size:0.82rem;">${t.role}</span>
              </div>
            </div>
            <div class="stars">${window.renderStars(t.rating)}</div>
            <p class="testimonial-card__quote">"${t.quote}"</p>
          </article>
        `
          )
          .join('')}
      </div>
    `
      )
      .join('');

    let currentSlide = 0;
    dotsWrap.innerHTML = slides
      .map(
        (_, idx) =>
          `<button type="button" class="slider-dot ${idx === 0 ? 'is-active' : ''}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>`
      )
      .join('');

    const goToSlide = (idx) => {
      currentSlide = (idx + slides.length) % slides.length;
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
      dotsWrap.querySelectorAll('.slider-dot').forEach((d, i) => {
        d.classList.toggle('is-active', i === currentSlide);
      });
    };

    prevBtn?.addEventListener('click', () => goToSlide(currentSlide - 1));
    nextBtn?.addEventListener('click', () => goToSlide(currentSlide + 1));
    dotsWrap.querySelectorAll('.slider-dot').forEach((dot) => {
      dot.addEventListener('click', () => goToSlide(Number(dot.dataset.slide)));
    });
  }
}

function initGlobalUI() {
  // 1. Premium Loader Fade-Out
  const loader = document.getElementById('pageLoader');
  if (loader) {
    setTimeout(() => loader.classList.add('is-hidden'), 320);
  }

  // 2. Sticky Header Scroll Shadow
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('is-scrolled', window.scrollY > 12);
  });

  // 3. Mobile Nav Drawer
  const mobileNav = document.getElementById('mobileNav');
  const mobileBackdrop = document.getElementById('mobileNavBackdrop');
  const openMobile = () => {
    mobileNav?.classList.add('is-open');
    mobileBackdrop?.classList.add('is-open');
  };
  const closeMobile = () => {
    mobileNav?.classList.remove('is-open');
    mobileBackdrop?.classList.remove('is-open');
  };
  document.getElementById('mobileMenuBtn')?.addEventListener('click', openMobile);
  document.getElementById('mobileNavClose')?.addEventListener('click', closeMobile);
  mobileBackdrop?.addEventListener('click', closeMobile);

  // 4. Header & Mobile Search Redirect
  const bindSearch = (formId, inputId) => {
    const form = document.getElementById(formId);
    const input = document.getElementById(inputId);
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input?.value.trim() || '';
      window.location.href = q ? `shop.html?search=${encodeURIComponent(q)}` : 'shop.html';
    });
  };
  bindSearch('headerSearchForm', 'headerSearchInput');
  bindSearch('mobileSearchForm', 'mobileSearchInput');

  // 5. Quick View Close
  const qvModal = document.getElementById('quickViewModal');
  document.getElementById('qvClose')?.addEventListener('click', () => qvModal?.classList.remove('is-open'));
  qvModal?.addEventListener('click', (e) => {
    if (e.target === qvModal) qvModal.classList.remove('is-open');
  });

  // 6. Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // 7. Footer Year
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  if (page === 'home') {
    renderHomePage();
  } else if (page === 'categories') {
    renderCategoriesGrid('allCategoriesGrid');
  }

  initGlobalUI();
  window.TechNovaCart?.updateCartBadge();
  window.TechNovaWishlist?.updateWishlistBadge();
  window.TechNovaWishlist?.syncWishlistButtons();
});
