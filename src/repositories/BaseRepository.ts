import { Pool } from 'pg';

export class BaseRepository<T> {
  protected pool: Pool;
  protected tableName: string;

  constructor(pool: Pool, tableName: string) {
    this.pool = pool;
    this.tableName = tableName;
  }

  async findAll(): Promise<T[]> {
    try {
      const query = `SELECT * FROM ${this.tableName}`;
      const result = await this.pool.query(query);
      return result.rows;
    } catch (error) {
      console.error(`Error retrieving all from ${this.tableName}:`, error);
      throw new Error('Database error');
    }
  }

  async findById(id: number): Promise<T | null> {
    try {
      const query = `SELECT * FROM ${this.tableName} WHERE id = $1`;
      const result = await this.pool.query(query, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error(`Error retrieving by id from ${this.tableName}:`, error);
      throw new Error('Database error');
    }
  }

  // Add more generic methods for the repository pattern
}