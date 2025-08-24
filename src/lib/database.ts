import { Pool } from 'pg';
import { databaseConfig } from '../config/databaseConfig';

const pool = new Pool(databaseConfig);

export const query = async (text: string, params?: any[]) => {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res.rows;
  } catch (err) {
    console.error('Database error:', err);
    throw err;
  } finally {
    client.release();
  }
};