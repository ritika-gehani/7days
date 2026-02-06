// Serper API response types
// See: https://serper.dev/playground

/**
 * A single search result from Serper API
 */
export type WebResult = {
  title: string;
  link: string;
  snippet: string;
  date?: string;
  position: number;
};

/**
 * The full response from Serper API
 */
export type WebSearchResponse = {
  organic: WebResult[];
  searchParameters: {
    q: string;
    type: string;
  };
};
