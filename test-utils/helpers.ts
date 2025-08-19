import { Pool } from 'pg';

export const createTestUser = async (pool: Pool, username: string, email: string, passwordHash: string) => {
  const result = await pool.query(
    'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
    [username, email, passwordHash]
  );
  return result.rows[0];
};

export const deleteTestUser = async (pool: Pool, userId: number) => {
  await pool.query('DELETE FROM users WHERE id = $1', [userId]);
};