import request from 'supertest';
import app from '../../app';
import { setupDatabase, teardownDatabase } from '../../test-utils/setup';

beforeAll(setupDatabase);
afterAll(teardownDatabase);

describe('User Integration Tests', () => {
  it('should fetch user data by ID', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('username');
  });

  it('should update user data', async () => {
    const res = await request(app).put('/api/users/1').send({ email: 'newemail@example.com' });
    expect(res.statusCode).toEqual(200);
  });
});