import { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cors from 'cors';
import bcrypt from 'bcrypt';
import { validationResult, checkSchema } from 'express-validator';
import { auditLog } from './auditLog';

// Rate limiting middleware
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests, please try again later.'
});

// CORS configuration
const corsOptions = {
  origin: 'https://your-trusted-domain.com',
  optionsSuccessStatus: 200
};

// Password hashing
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
}

// Input validation and sanitization
export function inputValidationMiddleware(schema: any) {
  return [
    checkSchema(schema),
    (req: Request, res: Response, next: NextFunction) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }
      next();
    }
  ];
}

// Security headers and middleware
export function securityMiddleware(app: any) {
  app.use(helmet());
  app.use(limiter);
  app.use(cors(corsOptions));
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Content-Security-Policy', "default-src 'self'");
    next();
  });
  app.use(sessionManagementMiddleware);
}

// Session management
function sessionManagementMiddleware(req: Request, res: Response, next: NextFunction) {
  if (!req.session) {
    return next();
  }

  req.session.cookie.maxAge = 30 * 60 * 1000; // 30 minutes
  next();
}

// Audit logging
export function auditLoggingMiddleware(req: Request, res: Response, next: NextFunction) {
  auditLog({
    method: req.method,
    path: req.path,
    user: req.user?.id,
    time: new Date().toISOString()
  });
  next();
}
