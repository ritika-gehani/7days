"use client";

interface SearchHeaderProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSearch: () => void;
  onLogoClick: () => void;
}

export default function SearchHeader({
  query,
  onQueryChange,
  onSearch,
  onLogoClick,
}: SearchHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white header-border">
      <div className="mx-auto flex max-w-4xl items-center gap-4 px-4 py-3">
        {/* Logo */}
        <button
          onClick={onLogoClick}
          className="shrink-0 cursor-pointer border-none bg-transparent"
        >
          <span className="gradient-text text-2xl font-bold italic">
            7days
          </span>
        </button>

        {/* Search bar */}
        <div className="flex flex-1 items-center rounded-full border border-gray-200 bg-white px-4 py-2 transition-all focus-within:border-purple-300 focus-within:ring-2 focus-within:ring-purple-100">
          <svg
            className="mr-2 h-4 w-4 shrink-0 text-gray-400"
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
            onKeyDown={(e) => e.key === "Enter" && onSearch()}
            className="w-full bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            placeholder="Search any topic..."
          />
        </div>

        {/* Search button */}
        <button
          onClick={onSearch}
          className="shrink-0 cursor-pointer rounded-full bg-[#6c5ce7] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5a4bd6]"
        >
          Search
        </button>
      </div>
    </header>
  );
}
