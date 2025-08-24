import request from 'supertest';
import app from '../app';

describe('Authentication Integration Tests', () => {
  test('should login with valid credentials and receive a token', async () => {
    const credentials = { username: 'testuser', password: 'password123' };
    const response = await request(app).post('/api/auth/login').send(credentials);
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });

  test('should not login with invalid credentials', async () => {
    const credentials = { username: 'testuser', password: 'wrongpassword' };
    const response = await request(app).post('/api/auth/login').send(credentials);
    expect(response.status).toBe(401);
  });
});