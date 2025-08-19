import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { checkSchema, validationResult } from 'express-validator';

// PostgreSQL pool setup
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

// User TypeScript type
interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  profile_data: object;
  created_at: Date;
}

// Error handling middleware
function errorHandler(err: Error, req: Request, res: Response, next: NextFunction) {
  console.error(err.stack);
  res.status(500).json({ message: 'Internal server error', error: err.message });
}

// Request validation
const validateUserCreation = checkSchema({
  username: {
    in: ['body'],
    isString: true,
    notEmpty: true,
    errorMessage: 'Username is required and should be a non-empty string.',
  },
  email: {
    in: ['body'],
    isEmail: true,
    errorMessage: 'Valid email is required.',
  },
  password: {
    in: ['body'],
    isString: true,
    isLength: {
      options: { min: 6 },
    },
    errorMessage: 'Password must be at least 6 characters long.',
  },
});

// User management service class
class UserService {
  // Create a new user
  async createUser(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { username, email, password } = req.body;
      const passwordHash = await bcrypt.hash(password, 10);

      const result = await pool.query(
        'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
        [username, email, passwordHash]
      );

      const newUser: User = result.rows[0];
      const token = jwt.sign({ id: newUser.id }, JWT_SECRET, { expiresIn: '1h' });

      res.status(201).json({ user: newUser, token });
    } catch (error) {
      next(error);
    }
  }

  // Retrieve user profile information
  async getUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await pool.query('SELECT * FROM users WHERE id = $1', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      const user: User = result.rows[0];
      res.json(user);
    } catch (error) {
      next(error);
    }
  }

  // Update user profile information
  async updateUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { username, email, profile_data } = req.body;

      const result = await pool.query(
        'UPDATE users SET username = $1, email = $2, profile_data = $3 WHERE id = $4 RETURNING *',
        [username, email, JSON.stringify(profile_data), id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      const updatedUser: User = result.rows[0];
      res.json(updatedUser);
    } catch (error) {
      next(error);
    }
  }

  // Delete a user account
  async deleteUser(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await pool.query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);

      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }
}

export default new UserService();
