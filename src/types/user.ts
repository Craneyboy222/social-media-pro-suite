/* User types */

/**
 * Represents a user account in the application.
 */
export interface User {
  id: number;
  username: string;
  email: string;
  profileData: UserProfileData;
}

/**
 * Additional profile data that can be customized by the user.
 */
export interface UserProfileData {
  avatarUrl?: string;
  bio?: string;
  theme?: string;
  layoutPreferences?: Record<string, any>;
}

/**
 * Privacy settings for a user's post.
 */
export interface PrivacySettings {
  visibility: 'public' | 'friends' | 'private';
  exceptions?: number[]; // User IDs who are exceptions to the rule
}
