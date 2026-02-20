"use client";

interface HomePageProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSearch: () => void;
}

const SUGGESTIONS = [
  "AI news",
  "crypto markets",
  "tech layoffs",
  "climate change",
  "space exploration",
  "Formula 1",
];

export default function HomePage({
  query,
  onQueryChange,
  onSearch,
}: HomePageProps) {
  const handleSuggestionClick = (suggestion: string) => {
    onQueryChange(suggestion);
    // Small delay so user can see the chip fill in, then search
    setTimeout(() => {
      onSearch();
    }, 100);
  };

  return (
    <div className="home-gradient flex min-h-screen flex-col items-center justify-between px-4">
      {/* Main content — centered */}
      <div className="flex flex-1 flex-col items-center justify-center w-full max-w-2xl">
        {/* Badge */}
        <div className="mb-6 rounded-full border border-purple-200 bg-white/70 px-4 py-1.5 text-xs font-semibold tracking-widest text-[#6c5ce7] uppercase">
          Past 7 Days Only
        </div>

        {/* Big title */}
        <h1 className="gradient-text mb-4 text-7xl font-bold italic leading-tight sm:text-8xl">
          7days
        </h1>

        {/* Subtitle */}
        <p className="mb-10 text-lg text-gray-500">
          Catch up on any topic in minutes.
        </p>

        {/* Search bar */}
        <div className="search-shadow flex w-full max-w-xl items-center rounded-full bg-white px-5 py-3">
          <svg
            className="mr-3 h-5 w-5 shrink-0 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && query.trim()) onSearch();
            }}
            placeholder="Search any topic..."
            className="flex-1 bg-transparent text-base text-gray-800 outline-none placeholder:text-gray-400"
          />
          <button
            onClick={() => {
              if (query.trim()) onSearch();
            }}
            className="ml-3 shrink-0 cursor-pointer rounded-full bg-[#6c5ce7] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5a4bd6]"
          >
            Search
          </button>
        </div>

        {/* Suggestion chips */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <span className="text-sm text-gray-400">Try:</span>
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => handleSuggestionClick(s)}
              className="chip-hover cursor-pointer rounded-full border border-gray-200 bg-white/80 px-4 py-1.5 text-sm text-gray-600 transition-colors hover:text-[#6c5ce7]"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="pb-6 pt-12">
        <p className="text-sm text-[#6c5ce7]/60">
          Powered by real-time web search
        </p>
      </footer>
    </div>
  );
}
