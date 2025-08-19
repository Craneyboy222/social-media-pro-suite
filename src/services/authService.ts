import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Pool } from 'pg';
import { validationResult } from 'express-validator';
import { User } from '../models/user'; // Assuming a User model with TypeScript types
import { logger } from '../utils/logger'; // Custom logger for logging purposes

// Database connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// JWT secret key
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Token expiration time
const TOKEN_EXPIRATION = '1h';

// Sign up a new user
export const signUp = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const client = await pool.connect();
    try {
      const result = await client.query(
        'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id',
        [username, email, hashedPassword]
      );
      const userId = result.rows[0].id;
      const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });
      res.status(201).json({ token });
    } finally {
      client.release();
    }
  } catch (error) {
    logger.error('Error in signUp:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Log in an existing user
export const logIn = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // Validate request
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const client = await pool.connect();
    try {
      const result = await client.query('SELECT id, password_hash FROM users WHERE email = $1', [email]);
      if (result.rowCount === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const user = result.rows[0] as User;
      const passwordMatch = await bcrypt.compare(password, user.password_hash);
      if (!passwordMatch) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });
      res.status(200).json({ token });
    } finally {
      client.release();
    }
  } catch (error) {
    logger.error('Error in logIn:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Middleware to authenticate JWT
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.split(' ')[1];

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) {
        return res.status(403).json({ error: 'Forbidden' });
      }
      req.user = user;
      next();
    });
  } else {
    res.status(401).json({ error: 'Unauthorized' });
  }
};

// Refresh token service (if needed)
export const refreshToken = (req: Request, res: Response) => {
  const { token } = req.body;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) return res.status(403).json({ error: 'Forbidden' });

    const newToken = jwt.sign({ userId: user.userId }, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });
    res.status(200).json({ token: newToken });
  });
};
