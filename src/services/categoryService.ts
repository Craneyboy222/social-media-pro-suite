import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { logError } from '../utils/logger';

const pool = new Pool();

export const createCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.body;
    const result = await pool.query(
      'INSERT INTO categories (name) VALUES ($1) RETURNING id',
      [name]
    );
    res.status(201).json({ categoryId: result.rows[0].id });
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getCategory = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    logError(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};