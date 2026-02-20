"use client";

import SearchHeader from "./SearchHeader";

interface LoadingViewProps {
  query: string;
  onQueryChange: (query: string) => void;
  onSearch: () => void;
  onLogoClick: () => void;
}

export default function LoadingView({
  query,
  onQueryChange,
  onSearch,
  onLogoClick,
}: LoadingViewProps) {
  return (
    <div className="results-bg min-h-screen">
      <SearchHeader
        query={query}
        onQueryChange={onQueryChange}
        onSearch={onSearch}
        onLogoClick={onLogoClick}
      />

      <div className="flex min-h-[80vh] flex-col items-center justify-center">
        {/* Orbiting dots spinner */}
        <div className="relative mb-8 h-32 w-32">
          {/* Center orb — gradient purple-pink */}
          <div className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#8b6cc7] to-[#d94f8e] opacity-80" />

          {/* Outer ring of orbiting dots */}
          <div className="orbit-container absolute inset-0">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
              <div
                key={deg}
                className="absolute left-1/2 top-1/2"
                style={{
                  transform: `rotate(${deg}deg) translateY(-42px) translateX(-50%)`,
                }}
              >
                <div
                  className="pulse-dot rounded-full"
                  style={{
                    width: `${4 + (i % 3) * 2}px`,
                    height: `${4 + (i % 3) * 2}px`,
                    background:
                      i % 2 === 0
                        ? `rgba(124, 92, 191, ${0.5 + (i % 4) * 0.15})`
                        : `rgba(217, 79, 142, ${0.4 + (i % 3) * 0.2})`,
                    animationDelay: `${i * 0.18}s`,
                  }}
                />
              </div>
            ))}
          </div>

          {/* Inner ring of smaller dots */}
          <div className="orbit-container-reverse absolute inset-0">
            {[30, 120, 210, 300].map((deg, i) => (
              <div
                key={deg}
                className="absolute left-1/2 top-1/2"
                style={{
                  transform: `rotate(${deg}deg) translateY(-26px) translateX(-50%)`,
                }}
              >
                <div
                  className="pulse-dot rounded-full"
                  style={{
                    width: `${3 + (i % 2) * 2}px`,
                    height: `${3 + (i % 2) * 2}px`,
                    background:
                      i % 2 === 0
                        ? "rgba(124, 92, 191, 0.6)"
                        : "rgba(217, 79, 142, 0.5)",
                    animationDelay: `${i * 0.3}s`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Text */}
        <h2 className="mb-2 text-xl font-semibold text-gray-700">
          One sec...
        </h2>
        <p className="text-sm text-gray-400">Searching the past 7 days</p>
      </div>
    </div>
  );
}
