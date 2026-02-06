// Reddit API response types
// Minimal types for the fields we actually use

/**
 * Raw post from Reddit API
 * See: https://www.reddit.com/dev/api/
 */
export type RedditPost = {
  id: string;
  title: string;
  selftext: string;
  url: string;
  permalink: string;
  author: string;
  created_utc: number;
  score: number;
  subreddit: string;
};

/**
 * Reddit API search response structure
 */
export type RedditSearchResponse = {
  data: {
    children: Array<{
      data: RedditPost;
    }>;
    after?: string;
  };
};
