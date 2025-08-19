import { Pool } from 'pg';
import { dbConfig } from '../lib/database';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(dbConfig);
  }

  public getPool(): Pool {
    return this.pool;
  }

  public async close(): Promise<void> {
    await this.pool.end();
  }
}

export default new ConnectionPoolService();