import { Pool } from 'pg';
import { Product } from '../models/Product';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository<Product> {
  constructor(pool: Pool) {
    super(pool, 'products');
  }

  async createProduct(product: Product): Promise<Product> {
    try {
      const query = 'INSERT INTO products (name, description, price, category_id, stock) VALUES ($1, $2, $3, $4, $5) RETURNING *';
      const values = [product.name, product.description, product.price, product.category_id, product.stock];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Database error');
    }
  }

  async getProductById(id: number): Promise<Product | null> {
    try {
      const query = 'SELECT * FROM products WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving product by id:', error);
      throw new Error('Database error');
    }
  }

  // Add more product-specific methods as needed
}