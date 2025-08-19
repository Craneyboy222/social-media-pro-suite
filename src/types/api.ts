/* API types */

/**
 * Represents the structure of an API error response.
 */
export interface ApiError {
  status: number;
  message: string;
  details?: string;
}

/**
 * Options for filtering posts in API requests.
 */
export interface PostFilterOptions {
  privacySetting?: 'public' | 'friends' | 'private';
  userId?: number;
}

/**
 * API response for fetching posts.
 */
export interface PostResponse {
  posts: Post[];
  total: number;
}
