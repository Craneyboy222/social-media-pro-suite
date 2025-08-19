import { Pool } from 'pg';
import { createUser, getUserById, updateUser, deleteUser } from '../services/userService';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

describe('Database Unit Tests', () => {
  beforeAll(async () => {
    await pool.query('CREATE TEMP TABLE users (LIKE users INCLUDING ALL)');
  });

  afterAll(async () => {
    await pool.end();
  });

  test('createUser inserts a new user', async () => {
    const user = await createUser(pool, 'testuser', 'test@example.com', 'hashedpassword');
    expect(user.username).toBe('testuser');
  });

  test('getUserById retrieves user by ID', async () => {
    const user = await createUser(pool, 'testuser2', 'test2@example.com', 'hashedpassword');
    const retrievedUser = await getUserById(pool, user.id);
    expect(retrievedUser.email).toBe('test2@example.com');
  });

  test('updateUser updates user details', async () => {
    const user = await createUser(pool, 'testuser3', 'test3@example.com', 'hashedpassword');
    await updateUser(pool, user.id, { email: 'updated@example.com' });
    const updatedUser = await getUserById(pool, user.id);
    expect(updatedUser.email).toBe('updated@example.com');
  });

  test('deleteUser removes a user', async () => {
    const user = await createUser(pool, 'testuser4', 'test4@example.com', 'hashedpassword');
    await deleteUser(pool, user.id);
    const deletedUser = await getUserById(pool, user.id);
    expect(deletedUser).toBeUndefined();
  });
});