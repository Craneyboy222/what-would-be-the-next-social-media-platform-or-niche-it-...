import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class OrderRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'orders');
  }

  async createOrder(userId: number, productId: number, quantity: number) {
    try {
      const result = await this.pool.query(
        'INSERT INTO orders (user_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING *;',
        [userId, productId, quantity]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }

  async getOrderById(id: number) {
    return this.findById(id);
  }

  async updateOrder(id: number, updates: Partial<{ userId: number; productId: number; quantity: number }>) {
    return this.updateById(id, updates);
  }

  async deleteOrder(id: number) {
    return this.deleteById(id);
  }
}

export { OrderRepository };