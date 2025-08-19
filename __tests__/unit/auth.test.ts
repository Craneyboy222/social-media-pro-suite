import { authenticateUser, createUserToken } from '../services/auth';
import { testUser } from '../test-utils/tests';

describe('Authentication Service', () => {
  it('should authenticate a user with valid credentials', async () => {
    const token = await authenticateUser(testUser.username, 'correct_password');
    expect(token).toBeDefined();
  });

  it('should not authenticate a user with invalid credentials', async () => {
    await expect(authenticateUser(testUser.username, 'wrong_password')).rejects.toThrow('Invalid credentials');
  });

  it('should create a JWT token for a user', () => {
    const token = createUserToken(testUser);
    expect(token).toMatch(/^eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9/);
  });
});