import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class CategoryRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'categories');
  }

  async createCategory(name: string) {
    try {
      const result = await this.pool.query(
        'INSERT INTO categories (name) VALUES ($1) RETURNING *;',
        [name]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }

  async getCategoryById(id: number) {
    return this.findById(id);
  }

  async updateCategory(id: number, updates: Partial<{ name: string }>) {
    return this.updateById(id, updates);
  }

  async deleteCategory(id: number) {
    return this.deleteById(id);
  }
}

export { CategoryRepository };