import { Pool } from 'pg';
import { Order } from '../models/Order';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository<Order> {
  constructor(pool: Pool) {
    super(pool, 'orders');
  }

  async createOrder(order: Order): Promise<Order> {
    try {
      const query = 'INSERT INTO orders (user_id, product_id, quantity, total_price) VALUES ($1, $2, $3, $4) RETURNING *';
      const values = [order.user_id, order.product_id, order.quantity, order.total_price];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Database error');
    }
  }

  async getOrderById(id: number): Promise<Order | null> {
    try {
      const query = 'SELECT * FROM orders WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving order by id:', error);
      throw new Error('Database error');
    }
  }

  // Add more order-specific methods as needed
}