import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeRole } from '../middleware/auth';
import { createProduct, deleteProduct, getProduct, updateProduct } from '../controllers/products';
import { logError } from '../middleware/logging';

const router = express.Router();

// Validation middleware
const validateProduct = [
  body('name').isString().withMessage('Product name must be a string'),
  body('description').isString().withMessage('Product description must be a string'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  body('stock').isInt({ gt: 0 }).withMessage('Stock must be a positive integer'),
  body('category').isString().withMessage('Category must be a string'),
];

const validateProductId = [
  param('id').isInt().withMessage('Product ID must be an integer')
];

// Error handling middleware
const handleError = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Route to create a new product
router.post(
  '/',
  authenticateUser,
  authorizeRole(['admin', 'manager']),
  validateProduct,
  handleError,
  async (req: Request, res: Response) => {
    try {
      const product = await createProduct(req.body);
      res.status(201).json(product);
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Route to get a product by ID
router.get(
  '/:id',
  authenticateUser,
  validateProductId,
  handleError,
  async (req: Request, res: Response) => {
    try {
      const product = await getProduct(parseInt(req.params.id));
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Route to update a product by ID
router.put(
  '/:id',
  authenticateUser,
  authorizeRole(['admin', 'manager']),
  validateProductId,
  validateProduct,
  handleError,
  async (req: Request, res: Response) => {
    try {
      const updatedProduct = await updateProduct(parseInt(req.params.id), req.body);
      if (!updatedProduct) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(updatedProduct);
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Route to delete a product by ID
router.delete(
  '/:id',
  authenticateUser,
  authorizeRole(['admin']),
  validateProductId,
  handleError,
  async (req: Request, res: Response) => {
    try {
      const success = await deleteProduct(parseInt(req.params.id));
      if (!success) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(204).send();
    } catch (error) {
      logError(error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

export default router;
