import request from 'supertest';
import app from '../app';

describe('User Integration Tests', () => {
  test('should retrieve user profile', async () => {
    const userId = 1;
    const response = await request(app).get(`/api/users/${userId}`);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('username');
  });

  test('should update user profile', async () => {
    const userId = 1;
    const updates = { email: 'updated@example.com' };
    const response = await request(app).put(`/api/users/${userId}`).send(updates);
    expect(response.status).toBe(200);
    expect(response.body.email).toBe('updated@example.com');
  });
});