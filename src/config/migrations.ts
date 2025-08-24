import { Client } from 'pg';
import { DATABASE_URL } from './env';

const runMigrations = async () => {
  const client = new Client({ connectionString: DATABASE_URL });
  await client.connect();
  try {
    await client.query('CREATE TABLE IF NOT EXISTS migrations (id SERIAL PRIMARY KEY, name VARCHAR(255), run_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP)');
    // Add further migration queries here
  } finally {
    await client.end();
  }
};

export default runMigrations;