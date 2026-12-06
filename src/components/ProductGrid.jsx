import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, onSelect }) {
  return (
    <ul className="product-grid">
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  );
}
