import request from 'supertest';
import app from '../../src/app';

const mockUserId = 1;

describe('User Integration Tests', () => {
  it('should retrieve user info', async () => {
    const res = await request(app).get(`/api/users/${mockUserId}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(mockUserId);
  });

  it('should return 404 for non-existing user', async () => {
    const res = await request(app).get('/api/users/999');
    expect(res.status).toBe(404);
  });
});