import { useEffect, useRef, useState } from "react";
import { formatCategory, formatPrice } from "../utils/format.js";

export default function ProductDetails({ product, onClose }) {
  const dialogRef = useRef(null);
  const [activeImage, setActiveImage] = useState(product.images?.[0] || product.thumbnail);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement;
    if (dialog && !dialog.open) dialog.showModal();
    return () => previouslyFocused?.focus?.();
  }, []);

  // Clicking the dark backdrop (the dialog element itself) closes the dialog
  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) onClose();
  }

  const images = product.images?.length ? product.images.slice(0, 4) : [product.thumbnail];
  const hasDiscount = product.discountPercentage > 0;
  const originalPrice = product.price / (1 - product.discountPercentage / 100);

  return (
    <dialog
      ref={dialogRef}
      className="details"
      aria-labelledby="details-title"
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      <div className="details-inner">
        <button type="button" className="close-btn" onClick={onClose} aria-label="Close details">
          ×
        </button>

        <div className="details-media">
          <img className="details-main-image" src={activeImage} alt={product.title} />
          {images.length > 1 && (
            <div className="thumbs">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  className={src === activeImage ? "thumb active" : "thumb"}
                  onClick={() => setActiveImage(src)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={src === activeImage}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="details-info">
          <p className="card-category">{formatCategory(product.category)}</p>
          <h2 id="details-title">{product.title}</h2>
          {product.brand && <p className="brand">by {product.brand}</p>}

          <p className="details-price">
            <span className="price">{formatPrice(product.price)}</span>
            {hasDiscount && (
              <>
                <s className="old-price">{formatPrice(originalPrice)}</s>
                <span className="badge">{Math.round(product.discountPercentage)}% off</span>
              </>
            )}
          </p>

          <p className="description">{product.description}</p>

          <dl className="facts">
            <div>
              <dt>Rating</dt>
              <dd>★ {product.rating.toFixed(1)}</dd>
            </div>
            <div>
              <dt>Availability</dt>
              <dd>{product.availabilityStatus || (product.stock > 0 ? "In Stock" : "Out of Stock")}</dd>
            </div>
            <div>
              <dt>Stock</dt>
              <dd>{product.stock} units</dd>
            </div>
          </dl>

          {product.tags?.length > 0 && (
            <ul className="tags">
              {product.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </dialog>
  );
}
