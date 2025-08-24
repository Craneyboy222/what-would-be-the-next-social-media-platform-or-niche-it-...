import { authenticateUser, generateToken } from '../services/auth';
import { verifyPassword } from '../utils/password';

describe('Authentication Unit Tests', () => {
  test('should authenticate user with valid credentials', async () => {
    const user = { id: 1, username: 'testuser', password: 'password123' };
    jest.spyOn(verifyPassword, 'verifyPassword').testReturnValue(true);
    const result = await authenticateUser(user.username, user.password);
    expect(result).toHaveProperty('token');
  });

  test('should not authenticate user with invalid credentials', async () => {
    const user = { id: 1, username: 'testuser', password: 'wrongpassword' };
    jest.spyOn(verifyPassword, 'verifyPassword').testReturnValue(false);
    await expect(authenticateUser(user.username, user.password)).rejects.toThrow('Invalid credentials');
  });

  test('should generate a valid JWT token', () => {
    const user = { id: 1, username: 'testuser' };
    const token = generateToken(user);
    expect(token).toBeDefined();
    expect(typeof token).toBe('string');
  });
});