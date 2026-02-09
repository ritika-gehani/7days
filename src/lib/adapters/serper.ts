// Serper API adapter
// Calls Serper API and returns normalized Item[]

import { Item } from '@/lib/schemas';
import { WebSearchResponse } from '@/lib/schemas/serper.schema';
import { normalizeWebResult } from './normalizers';

const SERPER_API_URL = 'https://google.serper.dev/search';

/**
 * Fetch web search results from Serper API
 * @param query - The search term (e.g., "AI news")
 * @param numResults - How many results to fetch (default 10)
 * @returns Array of normalized Items
 */
export async function fetchFromSerper(
  query: string,
  numResults: number = 10
): Promise<Item[]> {
  // Step 1: Get API key from environment variables
  const apiKey = process.env.SERPER_API_KEY;

  if (!apiKey) {
    throw new Error('SERPER_API_KEY is not set in environment variables');
  }

  // Step 2: Make POST request to Serper
  const response = await fetch(SERPER_API_URL, {
    method: 'POST',
    headers: {
      'X-API-KEY': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      q: query,
      num: numResults,
    }),
  });

  // Step 3: Check if request was successful
  if (!response.ok) {
    throw new Error(`Serper API error: ${response.status} ${response.statusText}`);
  }

  // Step 4: Parse JSON response
  const data: WebSearchResponse = await response.json();

  // Step 5: Convert each result to Item using normalizer
  const items: Item[] = data.organic.map((result) => normalizeWebResult(result));

  return items;
}
