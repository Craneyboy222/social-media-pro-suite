import { Pool } from 'pg';
import { Review } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository<Review> {
  constructor(pool: Pool) {
    super(pool, 'reviews');
  }

  async createReview(review: Review): Promise<Review> {
    try {
      const query = 'INSERT INTO reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *';
      const values = [review.user_id, review.product_id, review.rating, review.comment];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating review:', error);
      throw new Error('Database error');
    }
  }

  async getReviewById(id: number): Promise<Review | null> {
    try {
      const query = 'SELECT * FROM reviews WHERE id = $1';
      const result = await this.pool.query(query, [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving review by id:', error);
      throw new Error('Database error');
    }
  }

  // Add more review-specific methods as needed
}