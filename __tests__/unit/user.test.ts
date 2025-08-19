import { getUserById, createUser, updateUser } from '../services/user';
import { testUser, testNewUser } from '../test-utils/tests';

describe('User Service', () => {
  it('should retrieve a user by ID', async () => {
    const user = await getUserById(testUser.id);
    expect(user).toEqual(testUser);
  });

  it('should create a new user', async () => {
    const user = await createUser(testNewUser);
    expect(user).toHaveProperty('id');
  });

  it('should update user information', async () => {
    const updatedUser = await updateUser(testUser.id, { username: 'new_username' });
    expect(updatedUser.username).toBe('new_username');
  });
});