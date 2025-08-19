import { Pool } from 'pg';

export const setupDatabase = async () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  await pool.query('CREATE TEMP TABLE IF NOT EXISTS users (LIKE users INCLUDING ALL)');
  await pool.query('CREATE TEMP TABLE IF NOT EXISTS posts (LIKE posts INCLUDING ALL)');
  await pool.query('CREATE TEMP TABLE IF NOT EXISTS comments (LIKE comments INCLUDING ALL)');
  await pool.query('CREATE TEMP TABLE IF NOT EXISTS messages (LIKE messages INCLUDING ALL)');
  await pool.query('CREATE TEMP TABLE IF NOT EXISTS analytics (LIKE analytics INCLUDING ALL)');
  return pool;
};