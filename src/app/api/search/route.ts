// API route for search
// This endpoint will be called when users search for a topic
// Example: GET /api/search?q=AI+news

import { NextResponse } from 'next/server';
import { fetchAllSources } from '@/lib/adapters/serper';

export async function GET(request: Request) {
  // Step 1: Get the query from the URL
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  // Step 2: Validate - make sure query exists
  if (!query) {
    return NextResponse.json(
      { error: 'Missing query parameter "q"' },
      { status: 400 }
    );
  }

  try {
    // Step 3: Fetch from all sources (web, reddit, x) in parallel
    const items = await fetchAllSources(query);

    // Step 4: Return combined results
    return NextResponse.json({
      query,
      count: items.length,
      items,
    });
  } catch (error) {
    // Step 5: Handle errors
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch search results' },
      { status: 500 }
    );
  }
}
