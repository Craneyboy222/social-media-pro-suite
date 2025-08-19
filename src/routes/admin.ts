import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/auth';
import { logError, logInfo } from '../utils/logger';
import { getUsers, deleteUser, updateUserRole } from '../controllers/adminController';

const router = express.Router();

// Middleware for admin authentication
router.use(verifyAdminToken);

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logError(err.message);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Validation middleware
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logError('Validation error');
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to get a list of users
router.get('/users', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await getUsers();
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
});

// Route to delete a user
router.delete('/users/:id', [
  param('id').isInt().withMessage('User ID must be an integer')
], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = parseInt(req.params.id, 10);
    await deleteUser(userId);
    logInfo(`User ${userId} deleted`);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

// Route to update user role
router.put('/users/:id/role', [
  param('id').isInt().withMessage('User ID must be an integer'),
  body('role').isIn(['user', 'admin']).withMessage('Role must be either user or admin')
], validateRequest, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = parseInt(req.params.id, 10);
    const { role } = req.body;
    await updateUserRole(userId, role);
    logInfo(`User ${userId} role updated to ${role}`);
    res.status(200).json({ message: 'User role updated successfully' });
  } catch (err) {
    next(err);
  }
});

// Use error handling middleware
router.use(errorHandler);

export default router;
