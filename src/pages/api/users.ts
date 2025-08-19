import { NextApiRequest, NextApiResponse } from 'next';
import { query } from '../../lib/db';
import jwt from 'jsonwebtoken';

interface UserRequest extends NextApiRequest {
  body: {
    username: string;
    email: string;
    password: string;
  };
}

export default async function handler(req: UserRequest, res: NextApiResponse) {
  const { method } = req;
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  try {
    jwt.verify(token, process.env.JWT_SECRET!);
    switch (method) {
      case 'GET':
        const { id } = req.query;
        const result = await query('SELECT * FROM users WHERE id = $1', [id]);
        if (!result.rows.length) {
          return res.status(404).json({ error: 'User not found' });
        }
        return res.status(200).json(result.rows[0]);
      case 'POST':
        const { username, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const insertResult = await query(
          'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id',
          [username, email, hashedPassword]
        );
        return res.status(201).json({ id: insertResult.rows[0].id });
      default:
        res.setHeader('Allow', ['GET', 'POST']);
        return res.status(405).end(`Method ${method} Not Allowed`);
    }
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}