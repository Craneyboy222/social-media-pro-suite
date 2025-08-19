/* Error types */

/**
 * Custom error type for handling application-specific errors.
 */
export class AppError extends Error {
  public statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}

/**
 * Error types for authentication failures.
 */
export class AuthError extends AppError {
  constructor(message: string) {
    super(message, 401);
    this.name = 'AuthError';
  }
}
