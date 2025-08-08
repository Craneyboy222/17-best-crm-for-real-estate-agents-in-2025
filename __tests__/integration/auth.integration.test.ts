import request from 'supertest';
import app from '../../src/app';

const validCredentials = { email: 'test@example.com', password: 'validPassword' };
const invalidCredentials = { email: 'test@example.com', password: 'invalidPassword' };

describe('Authentication Integration Tests', () => {
  it('should login with valid credentials', async () => {
    const res = await request(app).post('/api/auth/login').send(validCredentials);
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('should fail login with invalid credentials', async () => {
    const res = await request(app).post('/api/auth/login').send(invalidCredentials);
    expect(res.status).toBe(401);
  });
});