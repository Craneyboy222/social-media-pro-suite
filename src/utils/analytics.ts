/* Analytics utilities */

// Calculate engagement rate
export function calculateEngagementRate(likes: number, comments: number, shares: number, followers: number): number {
  if (followers === 0) {
    throw new Error('Follower count cannot be zero');
  }
  return ((likes + comments + shares) / followers) * 100;
}

// Aggregate analytics data
export function aggregateAnalyticsData(data: Array<{ date: string, views: number, clicks: number }>): { views: number, clicks: number } {
  return data.reduce((acc, cur) => {
    acc.views += cur.views;
    acc.clicks += cur.clicks;
    return acc;
  }, { views: 0, clicks: 0 });
}