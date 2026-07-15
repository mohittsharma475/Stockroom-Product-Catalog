import { Link } from "react-router-dom";
import StarRating from "./StarRating";
import PriceTag from "./PriceTag";

export default function ProductCard({ product, to }) {
  return (
    <Link to={to} className="product-card" aria-label={`View ${product.title}`}>
      <div className="product-card__image-wrap">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="product-card__image"
        />
        <span className="product-card__category">{product.category}</span>
      </div>
      <div className="product-card__body">
        <h3 className="product-card__title">{product.title}</h3>
        <div className="product-card__meta">
          <PriceTag price={product.price} discountPercentage={product.discountPercentage} size="sm" />
          <StarRating value={product.rating} />
        </div>
      </div>
    </Link>
  );
}
