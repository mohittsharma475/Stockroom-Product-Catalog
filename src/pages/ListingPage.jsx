import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import FilterPanel from "../components/FilterPanel";
import ProductGrid from "../components/ProductGrid";
import Pagination from "../components/Pagination";
import { LoadingGrid, ErrorState, EmptyState } from "../components/StateViews";
import { useCatalog } from "../hooks/useCatalog";
import { fetchCategories } from "../api/products";

function parseBrands(param) {
  return param ? param.split(",").filter(Boolean) : [];
}

export default function ListingPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const search = searchParams.get("q") || "";
  const minPrice = searchParams.get("min") ?? "";
  const maxPrice = searchParams.get("max") ?? "";
  const brands = parseBrands(searchParams.get("brands"));
  const page = Number(searchParams.get("page") || 1);

  const [categories, setCategories] = useState([]);
  const [categoriesError, setCategoriesError] = useState(null);

  useEffect(() => {
    fetchCategories()
      .then(setCategories)
      .catch(() => setCategoriesError("Categories failed to load."));
  }, []);

  const {
    products,
    totalCount,
    totalPages,
    page: safePage,
    availableBrands,
    loading,
    error,
  } = useCatalog({ category, search, minPrice, maxPrice, brands, page });

  const updateParams = useCallback(
    (updates, { resetPage = true } = {}) => {
      const next = new URLSearchParams(searchParams);
      Object.entries(updates).forEach(([key, value]) => {
        if (value === "" || value === null || (Array.isArray(value) && value.length === 0)) {
          next.delete(key);
        } else if (Array.isArray(value)) {
          next.set(key, value.join(","));
        } else {
          next.set(key, String(value));
        }
      });
      if (resetPage) next.delete("page");
      setSearchParams(next);
    },
    [searchParams, setSearchParams]
  );

  function handleClearAll() {
    const next = new URLSearchParams();
    if (search) next.set("q", search);
    setSearchParams(next);
  }

  function handlePageChange(nextPage) {
    updateParams({ page: nextPage }, { resetPage: false });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildLink(product) {
    // Preserve current filters in the URL so the Back button on the
    // detail page can return here with everything still applied.
    return `/product/${product.id}?${searchParams.toString()}`;
  }

  return (
    <>
      <Navbar />
      <main className="listing">
        <div className="container listing__layout">
          <FilterPanel
            categories={categories}
            selectedCategory={category}
            onCategoryChange={(value) => updateParams({ category: value })}
            brands={availableBrands}
            selectedBrands={brands}
            onBrandsChange={(value) => updateParams({ brands: value })}
            minPrice={minPrice}
            maxPrice={maxPrice}
            onPriceApply={(min, max) => updateParams({ min, max })}
            onClearAll={handleClearAll}
            resultCount={totalCount}
          />

          <section className="listing__results">
            <div className="listing__results-header">
              <h1>{search ? `Results for "${search}"` : category || "All products"}</h1>
            </div>

            {categoriesError && (
              <p className="listing__categories-warning">{categoriesError}</p>
            )}

            {loading && <LoadingGrid />}

            {!loading && error && (
              <ErrorState message={error} onRetry={() => updateParams({}, { resetPage: false })} />
            )}

            {!loading && !error && totalCount === 0 && <EmptyState onReset={handleClearAll} />}

            {!loading && !error && totalCount > 0 && (
              <>
                <ProductGrid products={products} buildLink={buildLink} />
                <Pagination page={safePage} totalPages={totalPages} onPageChange={handlePageChange} />
              </>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
