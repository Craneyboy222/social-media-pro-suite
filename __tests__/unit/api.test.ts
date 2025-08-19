import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  it('should get user profile information', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('username');
  });

  it('should create a new user account', async () => {
    const res = await request(app).post('/api/users').send({ username: 'new_user', email: 'user@example.com', password: 'password' });
    expect(res.statusCode).toEqual(201);
  });

  it('should update user profile information', async () => {
    const res = await request(app).put('/api/users/1').send({ username: 'updated_user' });
    expect(res.statusCode).toEqual(200);
  });
});