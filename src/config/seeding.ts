import { Client } from 'pg';
import { DATABASE_URL } from './env';

const runSeeding = async () => {
  const client = new Client({ connectionString: DATABASE_URL });
  await client.connect();
  try {
    await client.query("INSERT INTO users (username, email, password_hash) VALUES ('admin', 'admin@example.com', 'hashedpassword');");
    // Add further seeding data here
  } finally {
    await client.end();
  }
};

export default runSeeding;