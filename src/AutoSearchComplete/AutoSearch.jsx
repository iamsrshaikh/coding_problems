import React, { useEffect, useRef, useState } from "react";

import InputBar from "./InputBar";
import SearchResults from "./SearchResults";

import { useDebounce } from "../commonHooks/useDebounce";
import { fetchProductResults } from "./service";

const AutoSearch = () => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [suggestionResult, setSuggestionResult] = useState([]);

  const debouncedQuery = useDebounce(query, 500);

  const selectedQueryRef = useRef(null);

  useEffect(() => {
    if (!debouncedQuery.trim() || selectedQueryRef.current === debouncedQuery) {
      setSuggestionResult([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function getProducts() {
      setLoading(true);
      const products = await fetchProductResults(debouncedQuery, controller);

      if (!controller.signal.aborted) {
        setSuggestionResult(products ?? []);
      }
      setLoading(false);
    }

    getProducts();

    return () => {
      controller.abort();
    };
  }, [debouncedQuery]);

  const handleQueryChange = (value) => {
    setQuery(value);
  };

  const handleClearQuery = () => {
    setQuery("");
  };

  const handleSelect = (product) => {
    selectedQueryRef.current = product.title;
    setQuery(product.title);
    setSuggestionResult([]);
  };

  return (
    <div className="autoSearchContainer">
      <InputBar
        query={query}
        handleQueryChange={handleQueryChange}
        handleClearQuery={handleClearQuery}
      />
      {loading && <p>Searching...</p>}
      <SearchResults
        suggestionResult={suggestionResult}
        handleSelect={handleSelect}
      />
    </div>
  );
};

export default AutoSearch;
