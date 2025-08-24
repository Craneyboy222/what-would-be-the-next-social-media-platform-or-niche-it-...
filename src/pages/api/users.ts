import { NextApiRequest, NextApiResponse } from 'next';
import { pool } from '../../lib/db';
import { validateUser, sanitizeInput } from '../../lib/validation';
import { verifyToken } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  const token = req.headers.authorization?.split(' ')[1];

  if (!token || !verifyToken(token)) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  switch (method) {
    case 'GET':
      try {
        const client = await pool.connect();
        const result = await client.query('SELECT id, username, email, created_at FROM users');
        client.release();
        res.status(200).json(result.rows);
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
      }
      break;
    case 'POST':
      try {
        const { username, email, password } = req.body;
        if (!validateUser(username, email, password)) {
          return res.status(400).json({ error: 'Invalid input' });
        }
        const client = await pool.connect();
        const sanitizedUsername = sanitizeInput(username);
        const sanitizedEmail = sanitizeInput(email);
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await client.query('INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id', [sanitizedUsername, sanitizedEmail, hashedPassword]);
        client.release();
        res.status(201).json({ userId: result.rows[0].id });
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}