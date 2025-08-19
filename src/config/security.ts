export const JWT_SECRET = process.env.JWT_SECRET || 'your-secure-secret';
export const JWT_EXPIRES_IN = '1h';

export const rateLimitConfig = {
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per window
};