# Stockroom — Product Catalog

A small e-commerce catalog (listing + detail page) built against the
[DummyJSON products API](https://dummyjson.com/docs/products), for the
Leegality Frontend Engineer Assessment.

## Setup

Requires Node 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

No environment variables or API keys are needed — DummyJSON is public.

## Stack

- React 19 (functional components + hooks only)
- React Router v7 for routing and URL-driven filter state
- Plain CSS with a small design-token system (no UI kit / Tailwind)
- Vite for dev server + build

## Architecture decisions

**Filters live in the URL, not in component state.**
`ListingPage` reads `category`, `q`, `min`, `max`, `brands`, and `page`
from `useSearchParams`. Every filter change writes back to the URL
instead of local state. This gets three things for free:
- Deep-linkable / shareable filtered views
- Browser back/forward works correctly
- The requirement *"previously selected filters should remain applied
  when navigating back [from the detail page]"* — each product card's
  link is built as `/product/:id?<current search params>`, so the
  Detail page's Back button can just rebuild `/?<those same params>`
  and land exactly where the user left off, with no extra state
  management or context needed.

**One data fetch per category, filtering/pagination done client-side.**
`useCatalog` fetches the full product list for the selected category
(`GET /products/category/:slug?limit=0`, or `GET /products?limit=0`
for "All categories"). Price range, brand, and search-term filtering,
plus the 8-per-page pagination, all run in memory over that set.
This was a deliberate trade-off: DummyJSON's `limit`/`skip` pagination
is server-side, but it has **no query params for price or brand**, so
combining "server-side page 2" with "client-side price filter" would
mean the visible page could silently shrink below the page size after
filtering. Fetching the category slice once and paginating in the
browser keeps "8 items per page" and "filters compose" both true at
the same time, which is what the brief asks for. For a catalog this
size (~194 products, well under 100 per category) this is fast and
simple; see "Improvements" below for how this would change at scale.

**Brands are derived from the fetched set, not a separate endpoint**
(DummyJSON doesn't expose one), per the brief's own instruction to
"extract unique brands from fetched products." Because the base fetch
is scoped to the selected category, the brand list in the sidebar
automatically narrows to brands that actually exist in that category.

**Component structure:**
```
src/
  api/products.js        fetch wrappers for the 4 DummyJSON endpoints used
  hooks/useCatalog.js     fetch + filter + paginate for the listing page
  hooks/useDebouncedValue.js  (available for search-as-you-type; see below)
  components/             Navbar, FilterPanel, ProductGrid, ProductCard,
                           Pagination, StarRating, PriceTag, StateViews
  pages/ListingPage.jsx    layout + wires URL state to the components above
  pages/DetailPage.jsx     fetches GET /products/:id, gallery + reviews
```

**Loading / error / empty states** are explicit, separate components
(`StateViews.jsx`) rather than inline conditionals scattered through
the page, so the same skeleton/error/empty treatment is reused on
both the grid and (loading/error variants) the detail page.

## Assumptions

- "Brand" filtering is derived from the fetched product set (per the
  brief) rather than pulled from a dedicated brands endpoint, since
  DummyJSON doesn't provide one.
- The search box in the header filters by product title. DummyJSON
  does have a `/products/search` endpoint, but since it can't be
  combined with the category endpoint, search is applied client-side
  in the same pass as the other filters so it can compose with
  category/price/brand rather than override them.
- Page size is fixed at 8 to match the provided mockups.
- "Combined filtering" is interpreted as AND across filter types
  (category AND price-range AND selected brands AND search term).
- Ratings shown on cards/detail use the `rating` field DummyJSON
  returns per product (not recomputed from the reviews array).
- No cart/account functionality was in scope — those icons in the
  navbar are visual only, matching the mockup.

## Improvements with more time

- **Debounced live search** — `useDebouncedValue` is already written
  but the current search box submits on Enter to keep the demo's
  network calls predictable; wiring it to fire `updateParams` on
  keystroke (debounced) would make search feel more immediate.
- **Move filtering server-side for large catalogs** — if a category
  ever exceeded a few hundred items, I'd stop fetching the full slice
  and instead page the category endpoint normally, re-fetching on
  every filter change with `skip`/`limit`, accepting the loss of true
  client-side brand/price combination unless the API added those as
  query params.
- **Optimistic/staleness handling** — show the previous page's
  products dimmed while a new filter's request is in flight, instead
  of swapping straight to the skeleton grid.
- **Tests** — component tests for `useCatalog`'s filtering logic and
  an integration test for the URL round-trip on the Back button would
  be the first things I'd add.
- **Image loading** — a proper `srcset`/placeholder strategy for
  product images instead of relying on `loading="lazy"` alone.
- **Accessibility pass** — the star rating is currently visual with an
  aria-label; a fuller pass would add roving tabindex to the brand
  checkbox list and verify contrast on the amber accent at small sizes.
