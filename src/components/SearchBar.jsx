export default function SearchBar({ value, onChange }) {
  return (
    <div className="field field-search">
      <label htmlFor="search">Search products</label>
      <input
        id="search"
        type="search"
        placeholder="Search by name, brand or category"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
    </div>
  );
}
