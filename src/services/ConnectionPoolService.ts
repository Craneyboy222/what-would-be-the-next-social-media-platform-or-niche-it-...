import { Pool } from 'pg';
import { databaseConfig } from '../config/databaseConfig';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(databaseConfig);
  }

  getPool() {
    return this.pool;
  }

  async closeAllConnections() {
    await this.pool.end();
  }
}

export default new ConnectionPoolService();