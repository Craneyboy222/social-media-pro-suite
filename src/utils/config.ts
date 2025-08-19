/* Configuration */

// Application configuration
export const APP_CONFIG = {
  ENVIRONMENT: process.env.NODE_ENV || 'development',
  API_BASE_URL: process.env.API_BASE_URL || 'http://localhost:3000',
  SUPPORT_EMAIL: 'support@example.com'
};

// Security settings
export const SECURITY_CONFIG = {
  JWT_SECRET: process.env.JWT_SECRET || 'your-secure-jwt-secret',
  ENCRYPTION_KEY: process.env.ENCRYPTION_KEY || 'your-encryption-key'
};

// Logging configuration
export const LOGGING_CONFIG = {
  LEVEL: process.env.LOG_LEVEL || 'info',
  DESTINATION: process.env.LOG_DESTINATION || 'console'
};