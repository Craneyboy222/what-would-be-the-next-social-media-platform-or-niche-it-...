import { NextApiRequest, NextApiResponse } from 'next';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { pool } from '../../lib/db';
import { validateAuth, sanitizeInput } from '../../lib/validation';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'POST':
      try {
        const { email, password } = req.body;
        if (!validateAuth(email, password)) {
          return res.status(400).json({ error: 'Invalid input' });
        }
        const client = await pool.connect();
        const sanitizedEmail = sanitizeInput(email);
        const result = await client.query('SELECT * FROM users WHERE email = $1', [sanitizedEmail]);
        client.release();

        if (result.rows.length === 0) {
          return res.status(401).json({ error: 'User not found' });
        }

        const user = result.rows[0];
        const passwordMatch = await bcrypt.compare(password, user.password_hash);

        if (!passwordMatch) {
          return res.status(401).json({ error: 'Incorrect password' });
        }

        const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET!, { expiresIn: '1h' });
        res.status(200).json({ token });
      } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}