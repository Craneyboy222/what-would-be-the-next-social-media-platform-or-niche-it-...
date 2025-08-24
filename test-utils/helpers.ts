import { Pool } from 'pg';

export const getTestDatabasePool = () => {
  return new Pool({
    user: 'test',
    host: 'localhost',
    database: 'testdb',
    password: 'password',
    port: 5432,
  });
};

export const clearDatabase = async (pool: Pool) => {
  await pool.query('DELETE FROM users');
  await pool.query('DELETE FROM posts');
  await pool.query('DELETE FROM comments');
  await pool.query('DELETE FROM likes');
  await pool.query('DELETE FROM follows');
  await pool.query('DELETE FROM messages');
  await pool.query('DELETE FROM events');
};