import { useEffect, useMemo, useState } from "react";
import { fetchProductsByCategory } from "../api/products";

export const PAGE_SIZE = 8;

/**
 * Owns the "base" product set for the currently selected category and
 * applies search / price / brand filters + pagination on the client.
 *
 * DummyJSON's limit/skip pagination happens server-side per category,
 * but price and brand filtering has no matching query params, so we
 * pull the full category slice once and slice it up in the browser.
 */
export function useCatalog({ category, search, minPrice, maxPrice, brands, page }) {
  const [baseProducts, setBaseProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchProductsByCategory(category)
      .then((products) => {
        if (!cancelled) setBaseProducts(products);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Something went wrong while loading products.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [category]);

  const availableBrands = useMemo(() => {
    const set = new Set(baseProducts.map((p) => p.brand).filter(Boolean));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [baseProducts]);

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    const min = minPrice === "" ? -Infinity : Number(minPrice);
    const max = maxPrice === "" ? Infinity : Number(maxPrice);

    return baseProducts.filter((p) => {
      if (term && !p.title.toLowerCase().includes(term)) return false;
      if (Number.isFinite(min) && p.price < min) return false;
      if (Number.isFinite(max) && p.price > max) return false;
      if (brands.length > 0 && !brands.includes(p.brand)) return false;
      return true;
    });
  }, [baseProducts, search, minPrice, maxPrice, brands]);

  const totalCount = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const pagedProducts = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredProducts.slice(start, start + PAGE_SIZE);
  }, [filteredProducts, safePage]);

  return {
    products: pagedProducts,
    totalCount,
    totalPages,
    page: safePage,
    availableBrands,
    loading,
    error,
  };
}
