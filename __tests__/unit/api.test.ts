import request from 'supertest';
import app from '../app';

describe('API Unit Tests', () => {
  test('GET /api/users should return a list of users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/users should create a new user', async () => {
    const newUser = { username: 'testuser', email: 'test@example.com', password: 'password123' };
    const response = await request(app).post('/api/users').send(newUser);
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});