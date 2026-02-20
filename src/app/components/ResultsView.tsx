"use client";

import SearchHeader from "./SearchHeader";
import type { SearchData, SearchResult } from "../page";

interface ResultsViewProps {
  query: string;
  results: SearchData | null;
  error: string | null;
  onQueryChange: (query: string) => void;
  onSearch: () => void;
  onLogoClick: () => void;
}

const SOURCE_BADGE: Record<string, { color: string; bg: string; label?: string }> = {
  reddit: { color: "#ff4500", bg: "#fff1ed", label: "Reddit" },
  x: { color: "#1d9bf0", bg: "#e8f5fd", label: "X" },
};

const WEB_BADGE_COLORS = [
  { color: "#0066c0", bg: "#e6f2ff" },
  { color: "#2d8a4e", bg: "#e6f5ec" },
  { color: "#7c5cbf", bg: "#f0ecf9" },
  { color: "#d94f8e", bg: "#fce8f0" },
  { color: "#e67e22", bg: "#fef3e6" },
  { color: "#2980b9", bg: "#ebf5fb" },
  { color: "#8e44ad", bg: "#f4ecf7" },
  { color: "#c0392b", bg: "#fdedec" },
];

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function getBadge(source: string, url: string, index: number) {
  const domain = getDomain(url).toLowerCase();
  if (source === "reddit" || domain.includes("reddit.com")) {
    return { ...SOURCE_BADGE.reddit, label: getDomain(url) };
  }
  if (source === "x" || domain.includes("x.com") || domain.includes("twitter.com")) {
    return { ...SOURCE_BADGE.x, label: getDomain(url) };
  }
  const webColor = WEB_BADGE_COLORS[index % WEB_BADGE_COLORS.length];
  return { ...webColor, label: getDomain(url) };
}

function parseRelativeTimeToHours(dateStr: string | null): number {
  if (!dateStr) return Infinity;
  const lower = dateStr.toLowerCase();
  const match = lower.match(/(\d+)\s*(second|minute|min|hour|day|week|month|year)/);
  if (!match) return Infinity;
  const num = parseInt(match[1], 10);
  const unit = match[2];
  if (unit.startsWith("second")) return num / 3600;
  if (unit.startsWith("min")) return num / 60;
  if (unit.startsWith("hour")) return num;
  if (unit.startsWith("day")) return num * 24;
  if (unit.startsWith("week")) return num * 24 * 7;
  if (unit.startsWith("month")) return num * 24 * 30;
  if (unit.startsWith("year")) return num * 24 * 365;
  return Infinity;
}

function deduplicateByUrl(items: SearchResult[]): SearchResult[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.url.replace(/\/$/, "").toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function sortByRecency(items: SearchResult[]): SearchResult[] {
  return [...items].sort(
    (a, b) => parseRelativeTimeToHours(a.publishedAt) - parseRelativeTimeToHours(b.publishedAt)
  );
}

const MOCK_SIMPLE_EXPLANATION = {
  tldr: "This is a placeholder — once LLM integration is added, this section will automatically generate a simple, jargon-free explanation of what all the search results mean taken together.",
  future:
    "This section will also explain what the trends could mean going forward, helping you understand the bigger picture without having to read every article.",
};

export default function ResultsView({
  query,
  results,
  error,
  onQueryChange,
  onSearch,
  onLogoClick,
}: ResultsViewProps) {
  const rawItems = results?.items ?? [];
  const allItems = sortByRecency(deduplicateByUrl(rawItems));
  const count = results?.count ?? 0;

  const isPeopleSource = (item: SearchResult) => {
    const domain = getDomain(item.url).toLowerCase();
    return (
      item.source === "reddit" ||
      item.source === "x" ||
      domain.includes("reddit.com") ||
      domain.includes("x.com") ||
      domain.includes("twitter.com")
    );
  };

  const newsItems = allItems.filter((item) => !isPeopleSource(item));
  const peopleItems = allItems.filter(isPeopleSource);

  return (
    <div className="results-bg min-h-screen">
      <SearchHeader
        query={query}
        onQueryChange={onQueryChange}
        onSearch={onSearch}
        onLogoClick={onLogoClick}
      />

      <div className="mx-auto max-w-3xl px-4 py-6">
        {/* Error state */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Results count */}
        {!error && (
          <div className="mb-6 flex items-center gap-2">
            <span className="text-sm text-gray-600">
              <strong>{count}</strong> results for{" "}
              <strong>&ldquo;{query}&rdquo;</strong>
            </span>
            <span className="rounded-full bg-[#ede8f8] px-3 py-0.5 text-xs font-medium text-[#6c5ce7]">
              past 7 days
            </span>
          </div>
        )}

        {/* AI Summary card — placeholder until LLM is wired */}
        {allItems.length > 0 && (
          <div className="card-shadow mb-4 rounded-xl bg-white p-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#6c5ce7]">
                <svg
                  className="h-4 w-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#6c5ce7]">
                Summary
              </span>
            </div>
            <p className="text-[15px] leading-7 text-gray-700">
              {allItems.map((item: SearchResult, i: number) => (
                <span key={item.id}>
                  {item.snippet}
                  {i < allItems.length - 1 && " "}
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-3.5 w-3.5 items-center justify-center text-[#6c5ce7] hover:text-[#5a4bd6]"
                  >
                    <svg
                      className="h-3 w-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>{" "}
                </span>
              ))}
            </p>
          </div>
        )}

        {/* What does this mean? card */}
        {allItems.length > 0 && (
          <div className="card-shadow mb-4 rounded-xl border border-purple-100 bg-gradient-to-br from-[#f9f7fe] to-[#fdf5f9] p-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#8b6cc7] to-[#d94f8e]">
                <svg
                  className="h-4 w-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#8b6cc7]">
                What does this mean?
              </span>
            </div>
            <div className="mb-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                In plain English
              </p>
              <p className="text-[15px] leading-7 text-gray-700">
                {MOCK_SIMPLE_EXPLANATION.tldr}
              </p>
            </div>
            <div className="rounded-lg bg-white/60 p-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#d94f8e]">
                Looking ahead
              </p>
              <p className="text-[15px] leading-7 text-gray-600">
                {MOCK_SIMPLE_EXPLANATION.future}
              </p>
            </div>
          </div>
        )}

        {/* ── Enterprise News ── */}
        {newsItems.length > 0 && (
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2d8a4e]">
                <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <span className="text-sm font-semibold uppercase tracking-wider text-[#2d8a4e]">
                Enterprise News
              </span>
              <span className="text-xs text-gray-400">({newsItems.length})</span>
            </div>

            {newsItems.map((result: SearchResult, i: number) => {
              const badge = getBadge(result.source, result.url, i);
              return (
                <div key={result.id} className="card-shadow mb-3 rounded-xl bg-white px-6 py-5 transition-shadow hover:shadow-md">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="source-badge" style={{ color: badge.color, backgroundColor: badge.bg }}>
                        {badge.label}
                      </span>
                      {result.publishedAt && (
                        <span className="text-xs text-gray-400">{result.publishedAt}</span>
                      )}
                    </div>
                    <a href={result.url} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gray-500">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                  <h3 className="mb-1.5 text-base font-semibold text-gray-900">{result.title}</h3>
                  <p className="text-sm leading-6 text-gray-500">{result.snippet}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* ── What People Are Saying ── */}
        {peopleItems.length > 0 && (
          <div className="mb-8">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#ff4500] to-[#1d9bf0]">
                <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <span className="text-sm font-semibold uppercase tracking-wider text-gray-600">
                What People Are Saying
              </span>
              <span className="text-xs text-gray-400">({peopleItems.length})</span>
            </div>

            {peopleItems.map((result: SearchResult, i: number) => {
              const badge = getBadge(result.source, result.url, i);
              return (
                <div key={result.id} className="card-shadow mb-3 rounded-xl bg-white px-6 py-5 transition-shadow hover:shadow-md">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="source-badge" style={{ color: badge.color, backgroundColor: badge.bg }}>
                        {badge.label}
                      </span>
                      {result.publishedAt && (
                        <span className="text-xs text-gray-400">{result.publishedAt}</span>
                      )}
                    </div>
                    <a href={result.url} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-gray-500">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                  <h3 className="mb-1.5 text-base font-semibold text-gray-900">{result.title}</h3>
                  <p className="text-sm leading-6 text-gray-500">{result.snippet}</p>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty state */}
        {!error && allItems.length === 0 && (
          <div className="mt-12 text-center text-gray-400">
            No results found for this query.
          </div>
        )}
      </div>
    </div>
  );
}
