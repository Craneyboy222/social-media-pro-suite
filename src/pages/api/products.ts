import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  try {
    switch (method) {
      case 'GET':
        const result = await query('SELECT * FROM products');
        return res.status(200).json(result.rows);
      case 'POST':
        const { name, price, description } = req.body;
        const insertResult = await query(
          'INSERT INTO products (name, price, description) VALUES ($1, $2, $3) RETURNING *',
          [name, price, description]
        );
        return res.status(201).json(insertResult.rows[0]);
      default:
        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}