/* Analytics utilities */

import { Client } from 'pg';

export async function logUserActivity(userId: number, activity: string): Promise<void> {
  const client = new Client();
  await client.connect();
  const query = 'INSERT INTO user_activities (user_id, activity, created_at) VALUES ($1, $2, NOW())';
  await client.query(query, [userId, activity]);
  await client.end();
}

export async function getAnalyticsData(query: string, params: any[] = []): Promise<any> {
  const client = new Client();
  await client.connect();
  const res = await client.query(query, params);
  await client.end();
  return res.rows;
}
