// API route for search
// This endpoint will be called when users search for a topic

import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  // TODO: Implement search logic
  return NextResponse.json({ message: 'Search endpoint ready' });
}
