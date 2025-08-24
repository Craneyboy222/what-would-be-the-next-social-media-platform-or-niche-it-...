import { NextApiRequest, NextApiResponse } from 'next';
import { verifyAdmin } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;
  const token = req.headers.authorization?.split(' ')[1];

  if (!token || !verifyAdmin(token)) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  switch (method) {
    case 'GET':
      // Handle GET request
      res.status(200).json({ message: 'Admin data fetched successfully' });
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}