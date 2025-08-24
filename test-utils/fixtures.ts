import { Pool } from 'pg';

export const seedDatabase = async (pool: Pool) => {
  await pool.query("INSERT INTO users (username, email, password_hash) VALUES ('testuser', 'test@example.com', 'hashedpass')");
  await pool.query("INSERT INTO posts (user_id, content) VALUES (1, 'Hello World')");
  await pool.query("INSERT INTO comments (post_id, user_id, content) VALUES (1, 1, 'Nice post!')");
  await pool.query("INSERT INTO likes (post_id, user_id) VALUES (1, 1)");
  await pool.query("INSERT INTO follows (follower_id, followee_id) VALUES (1, 2)");
  await pool.query("INSERT INTO messages (sender_id, receiver_id, content) VALUES (1, 2, 'Hello')");
  await pool.query("INSERT INTO events (user_id, title, event_date) VALUES (1, 'Test Event', '2023-01-01')");
};