export default function StarRating({ value = 0, size = 13 }) {
  const rounded = Math.round(value * 2) / 2;

  return (
    <span className="star-rating" aria-label={`Rated ${value.toFixed(1)} out of 5`}>
      <span className="star-rating__stars" style={{ fontSize: size }}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill =
            rounded >= i ? 1 : rounded >= i - 0.5 ? 0.5 : 0;
          return (
            <span key={i} className="star-rating__star" aria-hidden="true">
              <span
                className="star-rating__star-fill"
                style={{ width: `${fill * 100}%` }}
              >
                ★
              </span>
              <span className="star-rating__star-base">★</span>
            </span>
          );
        })}
      </span>
      <span className="star-rating__value">{value.toFixed(1)}</span>
    </span>
  );
}
