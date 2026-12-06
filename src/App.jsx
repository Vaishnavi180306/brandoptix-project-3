import { useMemo, useState } from "react";
import { useProducts } from "./hooks/useProducts.js";
import { formatCategory } from "./utils/format.js";
import SearchBar from "./components/SearchBar.jsx";
import SelectField from "./components/SelectField.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import ProductDetails from "./components/ProductDetails.jsx";
import Loader from "./components/Loader.jsx";
import ErrorMessage from "./components/ErrorMessage.jsx";
import EmptyState from "./components/EmptyState.jsx";

const PAGE_SIZE = 12;

const SORT_OPTIONS = [
  { value: "default", label: "Featured" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating-desc", label: "Top rated" },
  { value: "name-asc", label: "Name: A to Z" },
];

const SORTERS = {
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  "rating-desc": (a, b) => b.rating - a.rating,
  "name-asc": (a, b) => a.title.localeCompare(b.title),
};

export default function App() {
  const { products, status, error, retry } = useProducts();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState(null);

  const categoryOptions = useMemo(() => {
    const slugs = [...new Set(products.map((p) => p.category))].sort();
    return [
      { value: "all", label: "All categories" },
      ...slugs.map((slug) => ({ value: slug, label: formatCategory(slug) })),
    ];
  }, [products]);

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    const result = products.filter((p) => {
      const matchesCategory = category === "all" || p.category === category;
      const matchesText =
        text === "" ||
        p.title.toLowerCase().includes(text) ||
        (p.brand || "").toLowerCase().includes(text) ||
        p.category.toLowerCase().includes(text);
      return matchesCategory && matchesText;
    });
    return SORTERS[sort] ? [...result].sort(SORTERS[sort]) : result;
  }, [products, query, category, sort]);

  const visible = filtered.slice(0, visibleCount);

  // Any change to the filters starts the list from the first page again
  function updateFilter(setter) {
    return (value) => {
      setter(value);
      setVisibleCount(PAGE_SIZE);
    };
  }

  function resetFilters() {
    setQuery("");
    setCategory("all");
    setSort("default");
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <>
      <header className="site-header">
        <div className="container">
          <h1>Product Dashboard</h1>
          <p>Browse, search and filter products.</p>
        </div>
      </header>

      <main className="container">
        <section className="controls" aria-label="Search and filters">
          <SearchBar value={query} onChange={updateFilter(setQuery)} />
          <SelectField
            id="category"
            label="Category"
            value={category}
            options={categoryOptions}
            onChange={updateFilter(setCategory)}
          />
          <SelectField id="sort" label="Sort by" value={sort} options={SORT_OPTIONS} onChange={updateFilter(setSort)} />
        </section>

        {status === "loading" && <Loader />}

        {status === "error" && <ErrorMessage message={error} onRetry={retry} />}

        {status === "success" && (
          <>
            <p className="result-count" aria-live="polite">
              Showing {visible.length} of {filtered.length} products
            </p>

            {filtered.length === 0 ? (
              <EmptyState onReset={resetFilters} />
            ) : (
              <ProductGrid products={visible} onSelect={setSelected} />
            )}

            {visible.length < filtered.length && (
              <div className="load-more">
                <button type="button" className="btn" onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}>
                  Show more
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="site-footer">
        <div className="container">Data from DummyJSON. Built with React.</div>
      </footer>

      {selected && <ProductDetails key={selected.id} product={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
