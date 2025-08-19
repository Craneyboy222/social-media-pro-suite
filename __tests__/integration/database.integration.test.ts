import request from 'supertest';
import app from '../app'; // Assuming Express app is exported from app.js

describe('Database Integration Tests', () => {
  test('GET /api/users/:id retrieves user information', async () => {
    const response = await request(app).get('/api/users/1');
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('username');
  });

  test('POST /api/users creates a new user', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ username: 'newuser', email: 'new@example.com', password: 'password' });
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  test('GET /api/posts retrieves posts with filters', async () => {
    const response = await request(app).get('/api/posts?privacy=public');
    expect(response.statusCode).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/messages sends a new message', async () => {
    const response = await request(app)
      .post('/api/messages')
      .send({ senderId: 1, receiverId: 2, content: 'Hello' });
    expect(response.statusCode).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});