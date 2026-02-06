// Normalizer for web search results
// Converts Serper API response into our common Item format

import { Item } from '@/lib/schemas';
import { WebResult } from '@/lib/schemas/serper.schema';

/**
 * Convert Serper result to normalized Item
 */
export function normalizeWebResult(result: WebResult): Item {
  return {
    id: result.link,
    title: result.title,
    snippet: result.snippet,
    url: result.link,
    source: 'web',
    publishedAt: result.date ? new Date(result.date) : new Date(),
  };
}
