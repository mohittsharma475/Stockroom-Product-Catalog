export default function PriceTag({ price, discountPercentage, size = "md" }) {
  const hasDiscount = discountPercentage && discountPercentage > 0;
  const original = hasDiscount ? price / (1 - discountPercentage / 100) : null;

  return (
    <div className={`price-tag price-tag--${size}`}>
      <span className="price-tag__hole" aria-hidden="true" />
      <span className="price-tag__amount">${price.toFixed(2)}</span>
      {hasDiscount && (
        <span className="price-tag__original">${original.toFixed(2)}</span>
      )}
    </div>
  );
}
