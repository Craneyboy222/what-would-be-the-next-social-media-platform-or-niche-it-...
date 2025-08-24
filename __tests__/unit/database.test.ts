import { Pool } from 'pg';
import { createUser, getUserById, updateUser, deleteUser } from '../services/userService';

describe('User Service', () => {
  let pool: Pool;

  beforeAll(() => {
    pool = new Pool({
      user: 'test',
      host: 'localhost',
      database: 'testdb',
      password: 'password',
      port: 5432,
    });
  });

  afterAll(async () => {
    await pool.end();
  });

  it('should create a new user', async () => {
    const user = await createUser(pool, { username: 'testuser', email: 'test@example.com', password: 'securepass' });
    expect(user).toHaveProperty('id');
    expect(user).toHaveProperty('created_at');
  });

  it('should retrieve a user by ID', async () => {
    const user = await getUserById(pool, 1);
    expect(user).toHaveProperty('username', 'testuser');
  });

  it('should update a user', async () => {
    const updatedUser = await updateUser(pool, 1, { email: 'newemail@example.com' });
    expect(updatedUser).toHaveProperty('email', 'newemail@example.com');
  });

  it('should delete a user', async () => {
    const result = await deleteUser(pool, 1);
    expect(result).toBe(true);
  });
});