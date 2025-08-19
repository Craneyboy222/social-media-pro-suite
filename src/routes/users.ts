import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeUser } from '../middleware/auth';
import { createUser, getUserById, updateUser, deleteUser } from '../controllers/userController';
import { User } from '../models/User';

const router = express.Router();

// Middleware for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route: GET /api/users/:id
// Description: Retrieve user profile information
router.get(
  '/:id',
  authenticateUser,
  param('id').isInt().withMessage('User ID must be an integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.id, 10);
      const user = await getUserById(userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(user);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Route: POST /api/users
// Description: Create a new user account
router.post(
  '/',
  body('username').isString().notEmpty().withMessage('Username is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { username, email, password } = req.body;
      const newUser = await createUser({ username, email, password });
      res.status(201).json(newUser);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Route: PUT /api/users/:id
// Description: Update user profile information
router.put(
  '/:id',
  authenticateUser,
  authorizeUser,
  param('id').isInt().withMessage('User ID must be an integer'),
  body('email').optional().isEmail().withMessage('Valid email is required'),
  body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.id, 10);
      const updatedData = req.body;
      const updatedUser = await updateUser(userId, updatedData);
      if (!updatedUser) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.json(updatedUser);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Route: DELETE /api/users/:id
// Description: Delete a user account
router.delete(
  '/:id',
  authenticateUser,
  authorizeUser,
  param('id').isInt().withMessage('User ID must be an integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const userId = parseInt(req.params.id, 10);
      const success = await deleteUser(userId);
      if (!success) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(204).send();
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
