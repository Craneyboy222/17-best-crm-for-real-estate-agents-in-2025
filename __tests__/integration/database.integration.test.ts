import request from 'supertest';
import app from '../src/app';

describe('Database Integration Tests', () => {
  test('GET /api/leads should return all leads', async () => {
    const response = await request(app).get('/api/leads');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTruthy();
  });

  test('POST /api/leads should create a new lead', async () => {
    const newLead = { user_id: 1, name: 'Jane Doe', email: 'jane@example.com', phone: '0987654321', status: 'New' };
    const response = await request(app).post('/api/leads').send(newLead);
    expect(response.status).toBe(201);
    expect(response.body.id).toBeDefined();
  });

  // Add more integration tests for other endpoints...
});