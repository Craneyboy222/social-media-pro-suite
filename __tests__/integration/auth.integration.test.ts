import request from 'supertest';
import app from '../../app';
import { setupDatabase, teardownDatabase } from '../../test-utils/setup';

beforeAll(setupDatabase);
afterAll(teardownDatabase);

describe('Authentication Integration Tests', () => {
  it('should authenticate user and return a token', async () => {
    const res = await request(app).post('/api/auth/login').send({ username: 'test_user', password: 'password' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });

  it('should reject invalid login credentials', async () => {
    const res = await request(app).post('/api/auth/login').send({ username: 'test_user', password: 'wrong_password' });
    expect(res.statusCode).toEqual(401);
  });
});