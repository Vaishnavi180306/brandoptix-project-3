import { useCallback, useEffect, useState } from "react";

const API_URL = "https://dummyjson.com/products?limit=0";

// Fetches all products once and exposes loading / success / error state.
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");

    fetch(API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`The server responded with status ${response.status}.`);
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data.products);
        setStatus("success");
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(
          err instanceof TypeError
            ? "We could not reach the server. Check your internet connection."
            : err.message
        );
        setStatus("error");
      });

    return () => controller.abort();
  }, [attempt]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  return { products, status, error, retry };
}
