/* ==========================================================================
   TechNova — Shop Page Controller
   Handles URL parameters, sidebar filters, mobile drawer, sorting & load more
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  if (document.body.dataset.page !== 'shop') return;

  const products = window.TECHNOVA_DATA.products;
  const categories = window.TECHNOVA_DATA.categories;

  const state = {
    search: '',
    categories: [],
    brands: [],
    maxPrice: 400000,
    minRating: 0,
    inStockOnly: false,
    dealsOnly: false,
    sort: 'default',
    visibleLimit: 9
  };

  // Read URL parameters
  const params = new URLSearchParams(window.location.search);
  if (params.get('category')) state.categories = [params.get('category')];
  if (params.get('search')) state.search = params.get('search');
  if (params.get('deals') === 'true') state.dealsOnly = true;
  if (params.get('sort')) state.sort = params.get('sort');

  // Elements
  const catListEl = document.getElementById('filterCategories');
  const brandListEl = document.getElementById('filterBrands');
  const priceRangeEl = document.getElementById('priceRangeInput');
  const priceValueEl = document.getElementById('priceRangeValue');
  const searchInputEl = document.getElementById('shopSearchInput');
  const sortSelectEl = document.getElementById('sortSelect');
  const inStockEl = document.getElementById('inStockOnly');
  const dealsOnlyEl = document.getElementById('dealsOnly');
  const gridEl = document.getElementById('shopProductsGrid');
  const emptyEl = document.getElementById('shopEmptyState');
  const countEl = document.getElementById('resultsCount');
  const loadMoreWrap = document.getElementById('loadMoreWrap');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const pageTitleEl = document.getElementById('shopPageTitle');

  // Populate Category Checkboxes
  if (catListEl) {
    catListEl.innerHTML = categories
      .map(
        (c) => `
      <label class="filter-option">
        <input type="checkbox" value="${c.id}" ${state.categories.includes(c.id) ? 'checked' : ''} />
        <span>${c.name}</span>
      </label>
    `
      )
      .join('');
  }

  // Populate Brand Checkboxes
  const uniqueBrands = [...new Set(products.map((p) => p.brand))];
  if (brandListEl) {
    brandListEl.innerHTML = uniqueBrands
      .map(
        (b) => `
      <label class="filter-option">
        <input type="checkbox" value="${b}" />
        <span>${b}</span>
      </label>
    `
      )
      .join('');
  }

  // Sync initial UI values
  if (searchInputEl) searchInputEl.value = state.search;
  if (sortSelectEl) sortSelectEl.value = state.sort;
  if (dealsOnlyEl) dealsOnlyEl.checked = state.dealsOnly;
  if (state.dealsOnly && pageTitleEl) {
    pageTitleEl.textContent = 'Hot Tech Deals';
  }

  function renderShop() {
    const results = window.TechNovaFilters.filterAndSortProducts(products, state);
    const toShow = results.slice(0, state.visibleLimit);

    if (countEl) {
      countEl.textContent = `Showing ${toShow.length} of ${results.length} products`;
    }

    if (results.length === 0) {
      gridEl.innerHTML = '';
      emptyEl.style.display = 'block';
      loadMoreWrap.style.display = 'none';
      return;
    }

    emptyEl.style.display = 'none';
    gridEl.innerHTML = toShow.map((p) => window.createProductCardHTML(p)).join('');
    window.bindProductCardEvents(gridEl);
    window.TechNovaWishlist?.syncWishlistButtons();

    loadMoreWrap.style.display = results.length > state.visibleLimit ? 'block' : 'none';
  }

  // Event Listeners
  catListEl?.addEventListener('change', () => {
    state.categories = [...catListEl.querySelectorAll('input:checked')].map((i) => i.value);
    state.visibleLimit = 9;
    renderShop();
  });

  brandListEl?.addEventListener('change', () => {
    state.brands = [...brandListEl.querySelectorAll('input:checked')].map((i) => i.value);
    state.visibleLimit = 9;
    renderShop();
  });

  priceRangeEl?.addEventListener('input', () => {
    state.maxPrice = Number(priceRangeEl.value);
    if (priceValueEl) priceValueEl.textContent = `Up to ${window.formatPKR(state.maxPrice)}`;
    renderShop();
  });

  document.querySelectorAll('input[name="ratingFilter"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      state.minRating = Number(radio.value);
      renderShop();
    });
  });

  inStockEl?.addEventListener('change', () => {
    state.inStockOnly = inStockEl.checked;
    renderShop();
  });

  dealsOnlyEl?.addEventListener('change', () => {
    state.dealsOnly = dealsOnlyEl.checked;
    renderShop();
  });

  searchInputEl?.addEventListener('input', () => {
    state.search = searchInputEl.value;
    state.visibleLimit = 9;
    renderShop();
  });

  sortSelectEl?.addEventListener('change', () => {
    state.sort = sortSelectEl.value;
    renderShop();
  });

  loadMoreBtn?.addEventListener('click', () => {
    state.visibleLimit += 6;
    renderShop();
  });

  function resetAllFilters() {
    state.search = '';
    state.categories = [];
    state.brands = [];
    state.maxPrice = 400000;
    state.minRating = 0;
    state.inStockOnly = false;
    state.dealsOnly = false;
    state.sort = 'default';
    state.visibleLimit = 9;

    if (searchInputEl) searchInputEl.value = '';
    if (sortSelectEl) sortSelectEl.value = 'default';
    if (priceRangeEl) priceRangeEl.value = 400000;
    if (priceValueEl) priceValueEl.textContent = 'Up to PKR 400,000';
    if (inStockEl) inStockEl.checked = false;
    if (dealsOnlyEl) dealsOnlyEl.checked = false;
    if (pageTitleEl) pageTitleEl.textContent = 'Shop Technology';
    catListEl?.querySelectorAll('input').forEach((i) => (i.checked = false));
    brandListEl?.querySelectorAll('input').forEach((i) => (i.checked = false));
    const firstRating = document.querySelector('input[name="ratingFilter"][value="0"]');
    if (firstRating) firstRating.checked = true;

    renderShop();
  }

  document.getElementById('resetFiltersBtn')?.addEventListener('click', resetAllFilters);
  document.getElementById('emptyResetBtn')?.addEventListener('click', resetAllFilters);

  // Mobile Filter Drawer
  const sidebar = document.getElementById('shopSidebar');
  const backdrop = document.getElementById('filterDrawerBackdrop');
  const openDrawer = () => {
    sidebar?.classList.add('is-open');
    backdrop?.classList.add('is-open');
  };
  const closeDrawer = () => {
    sidebar?.classList.remove('is-open');
    backdrop?.classList.remove('is-open');
  };
  document.getElementById('openFilterDrawer')?.addEventListener('click', openDrawer);
  document.getElementById('closeFilterDrawer')?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);

  renderShop();
});
