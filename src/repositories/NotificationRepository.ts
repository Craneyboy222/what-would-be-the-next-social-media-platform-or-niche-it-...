import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class NotificationRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'notifications');
  }

  async createNotification(userId: number, message: string) {
    try {
      const result = await this.pool.query(
        'INSERT INTO notifications (user_id, message) VALUES ($1, $2) RETURNING *;',
        [userId, message]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }

  async getNotificationById(id: number) {
    return this.findById(id);
  }

  async deleteNotification(id: number) {
    return this.deleteById(id);
  }
}

export { NotificationRepository };