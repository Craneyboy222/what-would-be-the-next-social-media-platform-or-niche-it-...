import { createUser, getUserById } from '../services/user';
import { hashPassword } from '../utils/password';

describe('User Unit Tests', () => {
  test('should create a new user with hashed password', async () => {
    const userData = { username: 'newuser', email: 'newuser@example.com', password: 'password123' };
    jest.spyOn(hashPassword, 'hashPassword').testReturnValue('hashedpassword');
    const user = await createUser(userData);
    expect(user).toHaveProperty('id');
    expect(user.password).toBe('hashedpassword');
  });

  test('should retrieve user by ID', async () => {
    const userId = 1;
    const user = await getUserById(userId);
    expect(user).toBeDefined();
    expect(user.id).toBe(userId);
  });
});