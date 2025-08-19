import { Pool } from 'pg';
import { dbConfig } from '../lib/database';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(dbConfig);
  }

  public async query(text: string, params?: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res.rows;
    } catch (err) {
      console.error('Query error', err.stack);
      throw new Error('Database query failed');
    } finally {
      client.release();
    }
  }

  public async close(): Promise<void> {
    await this.pool.end();
  }
}

export default new DatabaseService();