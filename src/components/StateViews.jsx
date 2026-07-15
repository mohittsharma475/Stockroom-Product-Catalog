export function LoadingGrid({ count = 8 }) {
  return (
    <div className="product-grid" aria-busy="true" aria-live="polite">
      {Array.from({ length: count }).map((_, i) => (
        <div className="product-card product-card--skeleton" key={i}>
          <div className="skeleton skeleton--image" />
          <div className="skeleton skeleton--line" style={{ width: "70%" }} />
          <div className="skeleton skeleton--line" style={{ width: "40%" }} />
        </div>
      ))}
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-panel state-panel--error" role="alert">
      <p className="state-panel__title">Couldn't load the catalog</p>
      <p className="state-panel__body">{message}</p>
      {onRetry && (
        <button className="btn btn--primary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ onReset }) {
  return (
    <div className="state-panel">
      <p className="state-panel__title">No products match those filters</p>
      <p className="state-panel__body">
        Try widening the price range or clearing a filter to see more results.
      </p>
      {onReset && (
        <button className="btn btn--secondary" onClick={onReset}>
          Clear all filters
        </button>
      )}
    </div>
  );
}
