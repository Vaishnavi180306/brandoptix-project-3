import { formatCategory, formatPrice } from "../utils/format.js";

export default function ProductCard({ product, onSelect }) {
  return (
    <article className="product-card">
      <button type="button" className="card-button" onClick={() => onSelect(product)}>
        <span className="card-image">
          <img src={product.thumbnail} alt="" loading="lazy" width="300" height="300" />
        </span>
        <span className="card-body">
          <span className="card-category">{formatCategory(product.category)}</span>
          <span className="card-title">{product.title}</span>
          <span className="card-meta">
            <span className="price">{formatPrice(product.price)}</span>
            <span className="rating">★ {product.rating.toFixed(1)}</span>
          </span>
        </span>
      </button>
    </article>
  );
}
