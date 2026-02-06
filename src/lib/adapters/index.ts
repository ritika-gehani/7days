// Source adapters for 7days
// Each adapter fetches data from a specific source (X, Reddit, Web)

import { Item } from '@/lib/types';
import { XTweet } from '@/lib/types/x';
import { RedditPost } from '@/lib/types/reddit';
import { WebResult } from '@/lib/types/web';

/**
 * Convert X tweet to normalized Item
 */
export function normalizeXTweet(tweet: XTweet): Item {
  // TODO: Implement in Phase 2
  return {
    id: tweet.id,
    title: tweet.text.slice(0, 100), // First 100 chars as title
    snippet: tweet.text,
    url: `https://x.com/i/status/${tweet.id}`,
    source: 'x',
    publishedAt: new Date(tweet.created_at),
    score: tweet.public_metrics
      ? tweet.public_metrics.like_count + tweet.public_metrics.retweet_count
      : 0,
  };
}

/**
 * Convert Reddit post to normalized Item
 */
export function normalizeRedditPost(post: RedditPost): Item {
  // TODO: Implement in Phase 2
  return {
    id: post.id,
    title: post.title,
    snippet: post.selftext.slice(0, 300) || post.url,
    url: `https://reddit.com${post.permalink}`,
    source: 'reddit',
    publishedAt: new Date(post.created_utc * 1000), // Unix timestamp to Date
    author: post.author,
    score: post.score,
  };
}

/**
 * Convert web search result to normalized Item
 */
export function normalizeWebResult(result: WebResult): Item {
  // TODO: Implement in Phase 2
  return {
    id: result.url, // Use URL as ID for web results
    title: result.title,
    snippet: result.snippet,
    url: result.url,
    source: 'web',
    publishedAt: result.publishedDate
      ? new Date(result.publishedDate)
      : new Date(),
  };
}
