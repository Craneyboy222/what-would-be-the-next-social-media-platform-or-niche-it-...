import { Pool } from 'pg';

// Database connection pooling
const pool = new Pool({
  max: 20, // Max connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export const queryDatabase = async (queryText: string, params: any[]) => {
  const client = await pool.connect();
  try {
    const res = await client.query(queryText, params);
    return res;
  } finally {
    client.release();
  }
};

// Indexing and query optimization
export const optimizeDatabase = async () => {
  await queryDatabase('CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);', []);
  await queryDatabase('CREATE INDEX IF NOT EXISTS idx_posts_user_id ON posts(user_id);', []);
  await queryDatabase('CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);', []);
};

// Frontend code splitting and lazy loading
export const loadComponent = (componentLoader) => {
  return React.lazy(componentLoader);
};