import { Pool } from 'pg';
import { Category } from '../models/Category';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository<Category> {
  constructor(pool: Pool) {
    super(pool, 'categories');
  }

  async createCategory(category: Category): Promise<Category> {
    try {
      const query = 'INSERT INTO categories (name, description) VALUES ($1, $2) RETURNING *';
      const values = [category.name, category.description];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating category:', error);
      throw new Error('Database error');
    }
  }

  async getCategoryById(id: number): Promise<Category | null> {
    try {
      const query = 'SELECT * FROM categories WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving category by id:', error);
      throw new Error('Database error');
    }
  }

  // Add more category-specific methods as needed
}