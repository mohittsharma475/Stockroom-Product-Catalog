import ProductCard from "./ProductCard";

export default function ProductGrid({ products, buildLink }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} to={buildLink(product)} />
      ))}
    </div>
  );
}
