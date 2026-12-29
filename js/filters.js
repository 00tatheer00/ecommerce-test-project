/* ==========================================================================
   TechNova — Product Filtering & Sorting Engine
   ========================================================================== */

function filterAndSortProducts(products, state) {
  const query = (state.search || '').trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (query) {
      const hay = `${p.title} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    if (state.categories.length > 0 && !state.categories.includes(p.categorySlug)) {
      return false;
    }
    if (state.brands.length > 0 && !state.brands.includes(p.brand)) {
      return false;
    }
    if (p.price > state.maxPrice) {
      return false;
    }
    if (p.rating < state.minRating) {
      return false;
    }
    if (state.inStockOnly && !p.inStock) {
      return false;
    }
    if (state.dealsOnly && !p.isDeal) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (state.sort) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  return sorted;
}

window.TechNovaFilters = {
  filterAndSortProducts
};
