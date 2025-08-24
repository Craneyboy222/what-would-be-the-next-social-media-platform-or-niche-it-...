import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class ProductRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'products');
  }

  async createProduct(name: string, description: string, price: number) {
    try {
      const result = await this.pool.query(
        'INSERT INTO products (name, description, price) VALUES ($1, $2, $3) RETURNING *;',
        [name, description, price]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }

  async getProductById(id: number) {
    return this.findById(id);
  }

  async updateProduct(id: number, updates: Partial<{ name: string; description: string; price: number }>) {
    return this.updateById(id, updates);
  }

  async deleteProduct(id: number) {
    return this.deleteById(id);
  }
}

export { ProductRepository };