import { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { v4 as uuidv4 } from 'uuid';

// Database connection
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT || '5432'),
});

// Middleware for request validation
export const validateProductRequest = [
  check('name').isString().withMessage('Product name must be a string'),
  check('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
  check('description').optional().isString().withMessage('Description must be a string'),
  (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];

// Middleware for authentication
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Access token is missing' });
  }
  jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Product service
class ProductService {
  // Create product
  public async createProduct(req: Request, res: Response) {
    try {
      const { name, price, description } = req.body;
      const userId = req.user.id;
      const productId = uuidv4();
      await pool.query(
        'INSERT INTO products (id, name, price, description, user_id) VALUES ($1, $2, $3, $4, $5)',
        [productId, name, price, description, userId]
      );
      res.status(201).json({ message: 'Product created successfully', productId });
    } catch (error) {
      console.error('Error creating product:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Get product by ID
  public async getProductById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await pool.query('SELECT * FROM products WHERE id = $1', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(200).json(result.rows[0]);
    } catch (error) {
      console.error('Error retrieving product:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Update product
  public async updateProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, price, description } = req.body;
      const result = await pool.query(
        'UPDATE products SET name = $1, price = $2, description = $3 WHERE id = $4 RETURNING *',
        [name, price, description, id]
      );
      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(200).json({ message: 'Product updated successfully', product: result.rows[0] });
    } catch (error) {
      console.error('Error updating product:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Delete product
  public async deleteProduct(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const result = await pool.query('DELETE FROM products WHERE id = $1 RETURNING *', [id]);
      if (result.rows.length === 0) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
      console.error('Error deleting product:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new ProductService();
