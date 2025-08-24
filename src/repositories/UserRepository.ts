import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class UserRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'users');
  }

  async createUser(username: string, email: string, passwordHash: string) {
    try {
      const result = await this.pool.query(
        'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *;',
        [username, email, passwordHash]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }

  async getUserById(id: number) {
    return this.findById(id);
  }

  async updateUser(id: number, updates: Partial<{ username: string; email: string; passwordHash: string }>) {
    return this.updateById(id, updates);
  }

  async deleteUser(id: number) {
    return this.deleteById(id);
  }
}

export { UserRepository };