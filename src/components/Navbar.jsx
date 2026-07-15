import { Link, useNavigate, useSearchParams } from "react-router-dom";

export default function Navbar({ showSearch = true }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialQuery = params.get("q") || "";

  function handleSubmit(e) {
    e.preventDefault();
    const value = e.target.elements.q.value.trim();
    const next = new URLSearchParams(params);
    if (value) next.set("q", value);
    else next.delete("q");
    next.delete("page");
    navigate(`/?${next.toString()}`);
  }

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          <span className="navbar__brand-mark">◆</span>
          Stockroom
        </Link>

        {showSearch && (
          <form className="navbar__search" onSubmit={handleSubmit} role="search">
            <svg
              className="navbar__search-icon"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="7" cy="7" r="5.25" stroke="currentColor" strokeWidth="1.4" />
              <line x1="11" y1="11" x2="15" y2="15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              name="q"
              placeholder="Search the catalog…"
              defaultValue={initialQuery}
              aria-label="Search products"
            />
          </form>
        )}

        <div className="navbar__actions">
          <button className="navbar__icon-btn" aria-label="Cart" type="button">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 4h2l2.4 12.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="10" cy="21" r="1.3" fill="currentColor" />
              <circle cx="18" cy="21" r="1.3" fill="currentColor" />
            </svg>
          </button>
          <button className="navbar__icon-btn" aria-label="Account" type="button">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="8" r="3.6" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M4.5 20c1.4-3.7 4.3-5.6 7.5-5.6s6.1 1.9 7.5 5.6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
