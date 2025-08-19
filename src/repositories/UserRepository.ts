import { Pool } from 'pg';
import { User } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository<User> {
  constructor(pool: Pool) {
    super(pool, 'users');
  }

  async createUser(user: User): Promise<User> {
    try {
      const query = 'INSERT INTO users (username, email, password_hash, profile_data) VALUES ($1, $2, $3, $4) RETURNING *';
      const values = [user.username, user.email, user.password_hash, user.profile_data];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Database error');
    }
  }

  async getUserById(id: number): Promise<User | null> {
    try {
      const query = 'SELECT * FROM users WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving user by id:', error);
      throw new Error('Database error');
    }
  }

  // Add more user-specific methods as needed
}