export default function EmptyState({ onReset }) {
  return (
    <div className="state-box">
      <h2>No products found</h2>
      <p>Try a different search term or choose another category.</p>
      <button type="button" className="btn" onClick={onReset}>
        Clear filters
      </button>
    </div>
  );
}
