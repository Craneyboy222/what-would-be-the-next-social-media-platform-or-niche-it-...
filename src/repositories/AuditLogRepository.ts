import { Pool } from 'pg';
import { BaseRepository } from './BaseRepository';

class AuditLogRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool, 'audit_logs');
  }

  async createAuditLog(action: string, userId: number, details: string) {
    try {
      const result = await this.pool.query(
        'INSERT INTO audit_logs (action, user_id, details) VALUES ($1, $2, $3) RETURNING *;',
        [action, userId, details]
      );
      return result.rows[0];
    } catch (error) {
      this.handleError(error);
    }
  }

  async getAuditLogById(id: number) {
    return this.findById(id);
  }
}

export { AuditLogRepository };