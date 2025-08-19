import { Pool } from 'pg';
import { Notification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository<Notification> {
  constructor(pool: Pool) {
    super(pool, 'notifications');
  }

  async createNotification(notification: Notification): Promise<Notification> {
    try {
      const query = 'INSERT INTO notifications (user_id, message, is_read) VALUES ($1, $2, $3) RETURNING *';
      const values = [notification.user_id, notification.message, notification.is_read];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new Error('Database error');
    }
  }

  async getNotificationsForUser(userId: number): Promise<Notification[]> {
    try {
      const query = 'SELECT * FROM notifications WHERE user_id = $1';
      const result = await this.pool.query(query, [userId]);
      return result.rows;
    } catch (error) {
      console.error('Error retrieving notifications for user:', error);
      throw new Error('Database error');
    }
  }

  // Add more notification-specific methods as needed
}