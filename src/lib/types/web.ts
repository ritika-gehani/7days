// Web Search API response types
// Minimal types - exact shape depends on chosen provider (see QUESTIONS.md)

/**
 * Raw result from web search API
 * This is a generic shape; may need adjustment based on chosen provider
 */
export type WebResult = {
  title: string;
  url: string;
  snippet: string;
  publishedDate?: string;
};

/**
 * Web search API response
 */
export type WebSearchResponse = {
  results: WebResult[];
  totalResults?: number;
};
