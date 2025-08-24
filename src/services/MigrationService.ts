import { Client } from 'pg';
import { databaseConfig } from '../config/databaseConfig';
import { migrations } from '../lib/migrations';

class MigrationService {
  private client: Client;

  constructor() {
    this.client = new Client(databaseConfig);
  }

  async runMigrations() {
    try {
      await this.client.connect();
      for (const migration of migrations) {
        await this.client.query(migration);
      }
      console.log('Migrations applied successfully');
    } catch (err) {
      console.error('Migration error:', err);
      throw err;
    } finally {
      await this.client.end();
    }
  }
}

export default new MigrationService();