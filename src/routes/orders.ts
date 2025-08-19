import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Order, User } from '../models'; // Assuming Order and User are Sequelize models
import { authenticateToken, authorizeRole } from '../middleware/auth'; // Middleware for authentication and authorization
import logger from '../utils/logger'; // Custom logger utility

const router = express.Router();

// Utility function for error handling
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to create a new order
router.post(
  '/',
  authenticateToken,
  body('productId').isInt().withMessage('Product ID must be an integer'),
  body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be greater than 0'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { productId, quantity } = req.body;
      const userId = (req as any).user.id; // Assuming user ID is available in the request

      const order = await Order.create({
        productId,
        quantity,
        userId,
        status: 'pending'
      });

      res.status(201).json(order);
    } catch (error) {
      logger.error('Order creation failed:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Route to retrieve orders for the authenticated user
router.get('/', authenticateToken, async (req: Request, res: Response) => {
  try {
    const userId = (req as any).user.id;
    const orders = await Order.findAll({ where: { userId } });
    res.status(200).json(orders);
  } catch (error) {
    logger.error('Failed to retrieve orders:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// Route to get a specific order
router.get(
  '/:orderId',
  authenticateToken,
  param('orderId').isInt().withMessage('Order ID must be an integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { orderId } = req.params;
      const userId = (req as any).user.id;

      const order = await Order.findOne({ where: { id: orderId, userId } });
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      res.status(200).json(order);
    } catch (error) {
      logger.error('Order retrieval failed:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Route to update an order
router.put(
  '/:orderId',
  authenticateToken,
  authorizeRole('admin'), // Only admins can update orders
  param('orderId').isInt().withMessage('Order ID must be an integer'),
  body('status').isIn(['pending', 'shipped', 'delivered', 'canceled']).withMessage('Invalid status'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { orderId } = req.params;
      const { status } = req.body;

      const order = await Order.findByPk(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      order.status = status;
      await order.save();

      res.status(200).json(order);
    } catch (error) {
      logger.error('Order update failed:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Route to delete an order
router.delete(
  '/:orderId',
  authenticateToken,
  authorizeRole('admin'), // Only admins can delete orders
  param('orderId').isInt().withMessage('Order ID must be an integer'),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const { orderId } = req.params;

      const order = await Order.findByPk(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      await order.destroy();

      res.status(204).send();
    } catch (error) {
      logger.error('Order deletion failed:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
