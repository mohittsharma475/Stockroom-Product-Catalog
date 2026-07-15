import { useEffect, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import StarRating from "../components/StarRating";
import PriceTag from "../components/PriceTag";
import { fetchProductById } from "../api/products";

export default function DetailPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setActiveImage(0);

    fetchProductById(id)
      .then((data) => {
        if (!cancelled) setProduct(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "This product couldn't be loaded.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  function handleBack() {
    // The card link that brought us here copies the listing's filters
    // into this page's query string, so rebuilding "/" from them
    // restores the exact filtered view the user came from — this works
    // whether the user arrived via a click or a direct/shared URL.
    navigate(`/?${searchParams.toString()}`);
  }

  return (
    <>
      <Navbar showSearch={false} />
      <main className="detail">
        <div className="container detail__container">
          <button type="button" className="detail__back" onClick={handleBack}>
            ← Back
          </button>

          {loading && (
            <div className="detail__loading" aria-busy="true" aria-live="polite">
              <div className="skeleton skeleton--detail-image" />
              <div className="detail__loading-copy">
                <div className="skeleton skeleton--line" style={{ width: "60%", height: 28 }} />
                <div className="skeleton skeleton--line" style={{ width: "30%" }} />
                <div className="skeleton skeleton--line" style={{ width: "90%" }} />
                <div className="skeleton skeleton--line" style={{ width: "80%" }} />
              </div>
            </div>
          )}

          {!loading && error && (
            <div className="state-panel state-panel--error" role="alert">
              <p className="state-panel__title">Couldn't load this product</p>
              <p className="state-panel__body">{error}</p>
              <Link className="btn btn--secondary" to={`/?${searchParams.toString()}`}>
                Return to catalog
              </Link>
            </div>
          )}

          {!loading && !error && product && (
            <div className="detail__grid">
              <div className="detail__gallery">
                <div className="detail__gallery-main">
                  <img
                    src={product.images?.[activeImage] || product.thumbnail}
                    alt={product.title}
                  />
                </div>
                {product.images && product.images.length > 1 && (
                  <div className="detail__gallery-thumbs">
                    {product.images.slice(0, 6).map((src, i) => (
                      <button
                        key={src + i}
                        className={`detail__gallery-thumb ${
                          i === activeImage ? "detail__gallery-thumb--active" : ""
                        }`}
                        onClick={() => setActiveImage(i)}
                        aria-label={`Show image ${i + 1}`}
                        type="button"
                      >
                        <img src={src} alt="" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="detail__info">
                <span className="detail__eyebrow">{product.category}</span>
                <h1 className="detail__title">{product.title}</h1>

                <div className="detail__price-row">
                  <PriceTag price={product.price} discountPercentage={product.discountPercentage} size="lg" />
                  <StarRating value={product.rating} size={16} />
                </div>

                <dl className="detail__specs">
                  <div>
                    <dt>Brand</dt>
                    <dd>{product.brand || "—"}</dd>
                  </div>
                  <div>
                    <dt>Category</dt>
                    <dd>{product.category}</dd>
                  </div>
                  <div>
                    <dt>Stock</dt>
                    <dd>{product.stock > 0 ? `${product.stock} available` : "Out of stock"}</dd>
                  </div>
                </dl>

                <hr className="detail__divider" />

                <section>
                  <h2>Description</h2>
                  <p className="detail__description">{product.description}</p>
                </section>

                <hr className="detail__divider" />

                <section>
                  <h2>Reviews</h2>
                  {product.reviews && product.reviews.length > 0 ? (
                    <ul className="detail__reviews">
                      {product.reviews.map((review, i) => (
                        <li key={i} className="review">
                          <div className="review__header">
                            <span className="review__name">{review.reviewerName}</span>
                            <StarRating value={review.rating} size={12} />
                          </div>
                          <p className="review__comment">{review.comment}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="detail__no-reviews">No reviews yet for this product.</p>
                  )}
                </section>
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
