/* TypeScript types */
export interface User {
  id: number;
  username: string;
  email: string;
  profileData: Record<string, unknown>;
  createdAt: Date;
}

export interface Post {
  id: number;
  userId: number;
  content: string;
  mediaUrl?: string;
  privacySettings: Record<string, unknown>;
  createdAt: Date;
}

export interface AnalyticsData {
  id: number;
  userId: number;
  data: Record<string, unknown>;
  createdAt: Date;
}