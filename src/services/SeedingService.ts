import { Client } from 'pg';
import { databaseConfig } from '../config/databaseConfig';
import { seedData } from '../lib/seedData';

class SeedingService {
  private client: Client;

  constructor() {
    this.client = new Client(databaseConfig);
  }

  async seedDatabase() {
    try {
      await this.client.connect();
      for (const { query, values } of seedData) {
        await this.client.query(query, values);
      }
      console.log('Database seeded successfully');
    } catch (err) {
      console.error('Seeding error:', err);
      throw err;
    } finally {
      await this.client.end();
    }
  }
}

export default new SeedingService();