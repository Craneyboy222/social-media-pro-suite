import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import { Order, OrderStatus, User } from '../models';  // Assuming there are models defined for Order and User
import { authenticateUser, authorizeUser } from '../middleware/auth';
import { logError } from '../utils/logger';

const router = express.Router();

// TypeScript interfaces for Orders
interface OrderItem {
  productId: number;
  quantity: number;
}

interface OrderRequest {
  items: OrderItem[];
  totalAmount: number;
  paymentMethod: string;
}

// Create a new order
router.post('/orders', 
  authenticateUser, 
  authorizeUser('customer'), 
  [
    body('items').isArray().withMessage('Items should be an array'),
    body('totalAmount').isFloat({ gt: 0 }).withMessage('Total amount should be greater than 0'),
    body('paymentMethod').isString().withMessage('Payment method is required')
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const orderRequest: OrderRequest = req.body;
    const userId = req.user.id;

    try {
      const order = new Order({
        userId,
        items: orderRequest.items,
        totalAmount: orderRequest.totalAmount,
        paymentMethod: orderRequest.paymentMethod,
        status: OrderStatus.PENDING
      });

      await order.save();

      return res.status(201).json(order);
    } catch (error) {
      logError('Order Creation Error', error);
      return next(error);
    }
  }
);

// Get order by ID
router.get('/orders/:id', 
  authenticateUser, 
  authorizeUser('customer', 'admin'), 
  async (req: Request, res: Response, next: NextFunction) => {
    const orderId = parseInt(req.params.id, 10);
    const userId = req.user.id;

    try {
      const order = await Order.findByPk(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      if (order.userId !== userId && !req.user.isAdmin) {
        return res.status(403).json({ error: 'Unauthorized' });
      }

      return res.json(order);
    } catch (error) {
      logError('Order Retrieval Error', error);
      return next(error);
    }
  }
);

// Update order status
router.put('/orders/:id/status', 
  authenticateUser, 
  authorizeUser('admin'), 
  [
    body('status').isIn(Object.values(OrderStatus)).withMessage('Invalid status')
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const orderId = parseInt(req.params.id, 10);
    const { status } = req.body;

    try {
      const order = await Order.findByPk(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      order.status = status;
      await order.save();

      return res.json(order);
    } catch (error) {
      logError('Order Status Update Error', error);
      return next(error);
    }
  }
);

export default router;
