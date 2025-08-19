export interface SecurityConfig {
  jwtSecret: string;
  jwtExpiresIn: string;
  rateLimit: {
    windowMs: number;
    max: number;
  };
}