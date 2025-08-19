import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { logError } from '../utils/logger';

const pool = new Pool();

export const createReview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, productId, rating, comment } = req.body;
    const result = await pool.query(
      'INSERT INTO reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING id',
      [userId, productId, rating, comment]
    );
    res.status(201).json({ reviewId: result.rows[0].id });
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getReview = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM reviews WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Review not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};