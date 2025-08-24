import { query } from './database';
import { usersSeedData, postsSeedData } from '../lib/seeding';

export const seedDatabase = async () => {
  try {
    for (const user of usersSeedData) {
      await query('INSERT INTO users(username, email, password_hash) VALUES($1, $2, $3)', [user.username, user.email, user.password_hash]);
    }
    for (const post of postsSeedData) {
      await query('INSERT INTO posts(user_id, content) VALUES($1, $2)', [post.user_id, post.content]);
    }
    console.log('Database seeding completed');
  } catch (error) {
    console.error('Error seeding database', error);
  }
};