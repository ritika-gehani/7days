// Normalizer for web search results
// Converts Serper API response into our common Item format

import { Item, Source } from '@/lib/schemas';
import { WebResult } from '@/lib/schemas/serper.schema';

/**
 * Convert Serper result to normalized Item with a given source tag
 */
export function normalizeResult(result: WebResult, source: Source): Item {
  return {
    id: result.link,
    title: result.title,
    snippet: result.snippet,
    url: result.link,
    source,
    publishedAt: result.date ?? null,
  };
}
