// Serper API adapter
// Calls Serper API and returns normalized Item[]

import { Item, Source } from '@/lib/schemas';
import { WebSearchResponse } from '@/lib/schemas/serper.schema';
import { normalizeResult } from './normalizers';

const SERPER_API_URL = 'https://google.serper.dev/search';

/**
 * Raw Serper search — shared by all source-specific functions
 */
async function searchSerper(
  query: string,
  numResults: number
): Promise<WebSearchResponse> {
  const apiKey = process.env.SERPER_API_KEY;
  if (!apiKey) {
    throw new Error('SERPER_API_KEY is not set in environment variables');
  }

  const response = await fetch(SERPER_API_URL, {
    method: 'POST',
    headers: {
      'X-API-KEY': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      q: query,
      num: numResults,
      tbs: 'qdr:w',
    }),
  });

  if (!response.ok) {
    throw new Error(`Serper API error: ${response.status} ${response.statusText}`);
  }

  return response.json();
}

/**
 * Fetch general web results
 */
export async function fetchFromSerper(
  query: string,
  numResults: number = 10
): Promise<Item[]> {
  const data = await searchSerper(query, numResults);
  return data.organic.map((result) => normalizeResult(result, 'web'));
}

/**
 * Fetch Reddit results via Serper (site:reddit.com filter)
 */
export async function fetchRedditFromSerper(
  query: string,
  numResults: number = 5
): Promise<Item[]> {
  const data = await searchSerper(`${query} site:reddit.com`, numResults);
  return data.organic.map((result) => normalizeResult(result, 'reddit'));
}

/**
 * Fetch X/Twitter results via Serper (site:x.com filter)
 */
export async function fetchTwitterFromSerper(
  query: string,
  numResults: number = 5
): Promise<Item[]> {
  const data = await searchSerper(`${query} site:x.com OR site:twitter.com`, numResults);
  return data.organic.map((result) => normalizeResult(result, 'x'));
}

/**
 * Fetch from all sources in parallel and combine
 */
export async function fetchAllSources(
  query: string
): Promise<Item[]> {
  const [web, reddit, twitter] = await Promise.allSettled([
    fetchFromSerper(query, 10),
    fetchRedditFromSerper(query, 5),
    fetchTwitterFromSerper(query, 5),
  ]);

  const items: Item[] = [];
  if (web.status === 'fulfilled') items.push(...web.value);
  if (reddit.status === 'fulfilled') items.push(...reddit.value);
  if (twitter.status === 'fulfilled') items.push(...twitter.value);

  return items;
}
