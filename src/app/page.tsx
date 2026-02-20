"use client";

import { useState } from "react";
import HomePage from "./components/HomePage";
import LoadingView from "./components/LoadingView";
import ResultsView from "./components/ResultsView";

type AppView = "home" | "loading" | "results";

export interface SearchResult {
  id: string;
  title: string;
  snippet: string;
  url: string;
  source: string;
  publishedAt: string;
  author?: string;
  score?: number;
}

export interface SearchData {
  query: string;
  count: number;
  items: SearchResult[];
}

export default function Home() {
  const [view, setView] = useState<AppView>("home");
  const [query, setQuery] = useState("");
  const [searchedQuery, setSearchedQuery] = useState("");
  const [results, setResults] = useState<SearchData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    const trimmed = query.trim();
    setSearchedQuery(trimmed);
    setView("loading");
    setError(null);

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
      if (!res.ok) {
        throw new Error(`Search failed: ${res.status}`);
      }
      const data: SearchData = await res.json();
      setResults(data);
      setView("results");
    } catch (err) {
      console.error("Search error:", err);
      setError(err instanceof Error ? err.message : "Something went wrong");
      setView("results");
    }
  };

  const handleLogoClick = () => {
    setView("home");
    setQuery("");
    setSearchedQuery("");
    setResults(null);
    setError(null);
  };

  if (view === "loading") {
    return (
      <LoadingView
        query={query}
        onQueryChange={setQuery}
        onSearch={handleSearch}
        onLogoClick={handleLogoClick}
      />
    );
  }

  if (view === "results") {
    return (
      <ResultsView
        query={searchedQuery}
        results={results}
        error={error}
        onQueryChange={(q) => {
          setQuery(q);
          setSearchedQuery(q);
        }}
        onSearch={handleSearch}
        onLogoClick={handleLogoClick}
      />
    );
  }

  return (
    <HomePage query={query} onQueryChange={setQuery} onSearch={handleSearch} />
  );
}
