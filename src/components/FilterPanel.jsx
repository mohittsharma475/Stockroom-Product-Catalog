import { useState, useEffect } from "react";

export default function FilterPanel({
  categories,
  selectedCategory,
  onCategoryChange,
  brands,
  selectedBrands,
  onBrandsChange,
  minPrice,
  maxPrice,
  onPriceApply,
  onClearAll,
  resultCount,
}) {
  const [minDraft, setMinDraft] = useState(minPrice);
  const [maxDraft, setMaxDraft] = useState(maxPrice);

  useEffect(() => {
    setMinDraft(minPrice);
    setMaxDraft(maxPrice);
  }, [minPrice, maxPrice]);

  function toggleBrand(brand) {
    if (selectedBrands.includes(brand)) {
      onBrandsChange(selectedBrands.filter((b) => b !== brand));
    } else {
      onBrandsChange([...selectedBrands, brand]);
    }
  }

  function handlePriceSubmit(e) {
    e.preventDefault();
    onPriceApply(minDraft, maxDraft);
  }

  const hasActiveFilters =
    selectedCategory || selectedBrands.length > 0 || minPrice !== "" || maxPrice !== "";

  return (
    <aside className="filter-panel" aria-label="Filters">
      <div className="filter-panel__header">
        <h2>
          <span className="filter-panel__mark" aria-hidden="true">▤</span>
          Filters
        </h2>
        {hasActiveFilters && (
          <button type="button" className="filter-panel__clear" onClick={onClearAll}>
            Clear all
          </button>
        )}
      </div>

      <p className="filter-panel__count">
        {resultCount} {resultCount === 1 ? "item" : "items"} in stock
      </p>

      <section className="filter-section">
        <h3>Categories</h3>
        <ul className="filter-section__list">
          <li>
            <label className="filter-check">
              <input
                type="radio"
                name="category"
                checked={!selectedCategory}
                onChange={() => onCategoryChange("")}
              />
              <span>All categories</span>
            </label>
          </li>
          {categories.map((cat) => (
            <li key={cat.slug}>
              <label className="filter-check">
                <input
                  type="radio"
                  name="category"
                  checked={selectedCategory === cat.slug}
                  onChange={() => onCategoryChange(cat.slug)}
                />
                <span>{cat.name}</span>
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section className="filter-section">
        <h3>Price range</h3>
        <form className="filter-price" onSubmit={handlePriceSubmit}>
          <label className="filter-price__field">
            <span>Min</span>
            <input
              type="number"
              min="0"
              inputMode="decimal"
              placeholder="0"
              value={minDraft}
              onChange={(e) => setMinDraft(e.target.value)}
            />
          </label>
          <span className="filter-price__dash">–</span>
          <label className="filter-price__field">
            <span>Max</span>
            <input
              type="number"
              min="0"
              inputMode="decimal"
              placeholder="Any"
              value={maxDraft}
              onChange={(e) => setMaxDraft(e.target.value)}
            />
          </label>
        </form>
        <button type="button" className="btn btn--primary btn--block" onClick={handlePriceSubmit}>
          Apply
        </button>
      </section>

      <section className="filter-section">
        <h3>Brands</h3>
        {brands.length === 0 ? (
          <p className="filter-section__empty">No brands for this category.</p>
        ) : (
          <ul className="filter-section__list filter-section__list--scroll">
            {brands.map((brand) => (
              <li key={brand}>
                <label className="filter-check">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                  />
                  <span>{brand}</span>
                </label>
              </li>
            ))}
          </ul>
        )}
      </section>
    </aside>
  );
}
