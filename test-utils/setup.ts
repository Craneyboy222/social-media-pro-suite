import { Pool } from 'pg';

module.exports = async () => {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  await pool.query('BEGIN');
  return async () => {
    await pool.query('ROLLBACK');
    await pool.end();
  };
};