// Type definitions for 7days
// This file will contain shared types used across the app

/**
 * Source platforms we fetch from
 */
export type Source = 'x' | 'reddit' | 'web';

/**
 * Normalized item from any source
 * All adapters convert their raw data into this common shape
 */
export type Item = {
  id: string;
  title: string;
  snippet: string;
  url: string;
  source: Source;
  publishedAt: string | null;
  author?: string;
  score?: number;
};

/**
 * Search request parameters
 */
export type SearchParams = {
  query: string;
  days?: number; // defaults to 7
};

/**
 * Search response returned to frontend
 */
export type SearchResponse = {
  items: Item[];
  query: string;
  totalCount: number;
  fetchedAt: Date;
};
