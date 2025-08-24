import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class ReviewRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'reviews');
  }

  async createReview(userId: number, productId: number, rating: number, comment: string) {
    try {
      const result = await this.pool.query(
        'INSERT INTO reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *;',
        [userId, productId, rating, comment]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }

  async getReviewById(id: number) {
    return this.findById(id);
  }

  async updateReview(id: number, updates: Partial<{ rating: number; comment: string }>) {
    return this.updateById(id, updates);
  }

  async deleteReview(id: number) {
    return this.deleteById(id);
  }
}

export { ReviewRepository };