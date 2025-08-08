import { expect } from '@jest/globals';
import { queryDatabase } from '../src/database';

describe('Database Unit Tests', () => {
  test('should retrieve a user by ID', async () => {
    const userId = 1;
    const result = await queryDatabase('SELECT * FROM users WHERE id = $1', [userId]);
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(userId);
  });

  test('should insert a new lead', async () => {
    const leadData = { user_id: 1, name: 'John Doe', email: 'john@example.com', phone: '1234567890', status: 'New' };
    const result = await queryDatabase('INSERT INTO leads (user_id, name, email, phone, status) VALUES ($1, $2, $3, $4, $5) RETURNING id', Object.values(leadData));
    expect(result).toHaveLength(1);
    expect(result[0].id).toBeDefined();
  });

  // Add more unit tests for other tables and scenarios...
});