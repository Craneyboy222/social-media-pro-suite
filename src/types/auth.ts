/* Authentication types */

/**
 * Payload for user login.
 */
export interface LoginPayload {
  email: string;
  password: string;
}

/**
 * Response received after successful authentication.
 */
export interface AuthResponse {
  token: string;
  user: User;
}

/**
 * Represents the current authentication state.
 */
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
}
