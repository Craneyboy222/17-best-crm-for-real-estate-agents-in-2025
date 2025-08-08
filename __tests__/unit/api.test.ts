import request from 'supertest';
import app from '../../src/app';

describe('API Endpoints', () => {
  it('should fetch all leads', async () => {
    const res = await request(app).get('/api/leads');
    expect(res.status).toBe(200);
    expect(res.body).toBeInstanceOf(Array);
  });

  it('should create a new lead', async () => {
    const res = await request(app).post('/api/leads').send({
      name: 'New Lead',
      email: 'newlead@example.com',
      phone: '1234567890',
      status: 'New'
    });
    expect(res.status).toBe(201);
    expect(res.body.name).toBe('New Lead');
  });
});