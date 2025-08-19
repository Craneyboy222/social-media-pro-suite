import { Pool } from 'pg';
import { logError } from './logger';

const pool = new Pool({
  max: 20, // Maximum number of connections
  idleTimeoutMillis: 30000, // 30 seconds idle timeout
  connectionTimeoutMillis: 2000, // 2 seconds connection timeout
});

pool.on('error', (err) => {
  logError('Unexpected error on idle pool client:', err);
  process.exit(-1);
});

export function getPool() {
  return pool;
}

export async function executeQuery(query: string, params: any[] = []): Promise<any> {
  const client = await pool.connect();
  try {
    const res = await client.query(query, params);
    return res;
  } catch (error) {
    logError('Query execution error:', error);
    throw error;
  } finally {
    client.release();
  }
}