const BASE_URL = "https://dummyjson.com";

async function handleResponse(res) {
  if (!res.ok) {
    throw new Error(`Request failed with status ${res.status}`);
  }
  return res.json();
}

/**
 * Fetch every product for a given category (or all products when no
 * category is supplied). DummyJSON supports limit=0 to return the full
 * set, which we need client-side since price/brand filtering and
 * pagination for this app happen in the browser, not on the server.
 */
export async function fetchProductsByCategory(category) {
  const url = category
    ? `${BASE_URL}/products/category/${encodeURIComponent(category)}?limit=0`
    : `${BASE_URL}/products?limit=0`;
  const data = await fetch(url).then(handleResponse);
  return data.products ?? [];
}

export async function fetchCategories() {
  const data = await fetch(`${BASE_URL}/products/categories`).then(handleResponse);
  // The API returns objects like { slug, name, url }
  return data.map((c) => (typeof c === "string" ? { slug: c, name: c } : c));
}

export async function fetchProductById(id) {
  return fetch(`${BASE_URL}/products/${id}`).then(handleResponse);
}

export async function searchProducts(query) {
  const data = await fetch(
    `${BASE_URL}/products/search?q=${encodeURIComponent(query)}&limit=0`
  ).then(handleResponse);
  return data.products ?? [];
}
