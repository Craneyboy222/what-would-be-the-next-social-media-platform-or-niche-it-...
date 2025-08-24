import { Pool } from 'pg';
import { databaseConfig } from '../config/databaseConfig';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(databaseConfig);
  }

  async query(text: string, params?: any[]) {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res;
    } catch (err) {
      console.error('Database query error:', err);
      throw err;
    } finally {
      client.release();
    }
  }

  async close() {
    await this.pool.end();
  }
}

export default new DatabaseService();