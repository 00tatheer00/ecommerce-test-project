/* ==========================================================================
   TechNova — Product Details Page Controller
   Loads product by ?id=, gallery switching, quantity, cart, wishlist & specs
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page !== 'product') return;

  const products = window.TECHNOVA_DATA.products;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const product = products.find((p) => p.id === id) || products[0];

  const container = document.getElementById('productDetailContainer');
  const breadcrumbName = document.getElementById('breadcrumbProductName');
  const relatedGrid = document.getElementById('relatedProductsGrid');

  if (!container || !product) return;

  document.title = `${product.title} | TechNova Peshawar`;
  if (breadcrumbName) breadcrumbName.textContent = product.title;

  const inWish = window.TechNovaWishlist?.isInWishlist(product.id);
  const waText = encodeURIComponent(
    `Hello TechNova Peshawar, I am interested in ${product.title} (SKU: ${product.sku}).`
  );

  const specsRows = Object.entries(product.specs || {})
    .map(([key, val]) => `<tr><th>${key}</th><td>${val}</td></tr>`)
    .join('');

  const thumbsHTML = product.images
    .map(
      (img, idx) => `
      <button type="button" class="gallery-thumb ${idx === 0 ? 'is-active' : ''}" data-img="${img}" aria-label="View image ${idx + 1}">
        <img src="${img}" alt="${product.title} view ${idx + 1}" onerror="window.handleImgError(this)" />
      </button>
    `
    )
    .join('');

  container.innerHTML = `
    <div class="product-detail-grid">
      <div>
        <div class="gallery-main">
          <img id="mainProductImg" src="${product.images[0]}" alt="${product.title}" onerror="window.handleImgError(this)" />
        </div>
        <div class="gallery-thumbs" id="galleryThumbs">${thumbsHTML}</div>
      </div>

      <div>
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px; flex-wrap:wrap;">
          <span class="badge badge--blue">${product.brand}</span>
          <span class="demo-badge">SKU: ${product.sku}</span>
          <span class="badge" style="background:${product.inStock ? 'var(--success-soft)' : 'var(--danger-soft)'}; color:${product.inStock ? 'var(--success)' : 'var(--danger)'};">
            ${product.inStock ? 'In Stock (Demo)' : 'Out of Stock (Demo)'}
          </span>
        </div>

        <h1 style="font-size:clamp(1.6rem, 2.8vw, 2.2rem); margin-bottom:10px;">${product.title}</h1>

        <div class="product-card__rating" style="margin-bottom:16px;">
          <span class="stars">${window.renderStars(product.rating)}</span>
          <span><strong>${product.rating}</strong> (${product.reviewsCount} sample reviews)</span>
        </div>

        <div class="product-card__pricing" style="margin-bottom:18px;">
          <span class="price-current" style="font-size:1.75rem;">${window.formatPKR(product.price)}</span>
          <span class="price-original" style="font-size:1.05rem;">${window.formatPKR(product.originalPrice)}</span>
          <span class="badge badge--discount">Save ${product.discount}%</span>
        </div>

        <p class="text-muted" style="margin-bottom:24px; line-height:1.7;">${product.description}</p>

        <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap; margin-bottom:20px;">
          <div class="qty-selector">
            <button type="button" id="detailQtyDec" aria-label="Decrease quantity">-</button>
            <span id="detailQtyVal">1</span>
            <button type="button" id="detailQtyInc" aria-label="Increase quantity">+</button>
          </div>

          <button type="button" class="btn btn--primary" id="detailAddToCart" ${!product.inStock ? 'disabled style="opacity:0.6; cursor:not-allowed;"' : ''}>
            <i class="fa-solid fa-bag-shopping"></i> Add to Cart
          </button>

          <button type="button" class="btn btn--secondary ${inWish ? 'is-active' : ''}" id="detailWishlistBtn" data-wishlist-btn="${product.id}">
            <i class="${inWish ? 'fa-solid' : 'fa-regular'} fa-heart"></i> Wishlist
          </button>
        </div>

        <div style="margin-bottom:28px;">
          <a href="https://wa.me/923000000000?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp">
            <i class="fa-brands fa-whatsapp"></i> WhatsApp Inquiry (Placeholder)
          </a>
        </div>

        <div>
          <h2 style="font-size:1.15rem; margin-bottom:8px;">Technical Specifications</h2>
          <table class="specs-table">
            <tbody>${specsRows}</tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  // Gallery Thumbnail Switching
  const mainImg = document.getElementById('mainProductImg');
  const thumbs = document.querySelectorAll('#galleryThumbs .gallery-thumb');
  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      thumbs.forEach((t) => t.classList.remove('is-active'));
      thumb.classList.add('is-active');
      if (mainImg) mainImg.src = thumb.dataset.img;
    });
  });

  // Quantity & Cart
  let qty = 1;
  const qtyValEl = document.getElementById('detailQtyVal');
  document.getElementById('detailQtyDec')?.addEventListener('click', () => {
    if (qty > 1) {
      qty--;
      qtyValEl.textContent = qty;
    }
  });
  document.getElementById('detailQtyInc')?.addEventListener('click', () => {
    if (qty < 10) {
      qty++;
      qtyValEl.textContent = qty;
    }
  });

  document.getElementById('detailAddToCart')?.addEventListener('click', () => {
    window.TechNovaCart.addToCart(product.id, qty);
  });

  document.getElementById('detailWishlistBtn')?.addEventListener('click', () => {
    window.TechNovaWishlist.toggleWishlist(product.id);
  });

  // Related Products
  if (relatedGrid) {
    const related = products
      .filter((p) => p.id !== product.id && (p.categorySlug === product.categorySlug || p.isTrending))
      .slice(0, 4);
    relatedGrid.innerHTML = related.map((p) => window.createProductCardHTML(p)).join('');
    window.bindProductCardEvents(relatedGrid);
    window.TechNovaWishlist?.syncWishlistButtons();
  }
});
