// X (Twitter) API response types
// Minimal types for the fields we actually use

/**
 * Raw tweet from X API
 * See: https://developer.x.com/en/docs/twitter-api/tweets/search/api-reference
 */
export type XTweet = {
  id: string;
  text: string;
  created_at: string;
  author_id?: string;
  public_metrics?: {
    like_count: number;
    retweet_count: number;
    reply_count: number;
  };
};

/**
 * X API search response
 */
export type XSearchResponse = {
  data?: XTweet[];
  meta?: {
    result_count: number;
    next_token?: string;
  };
};
