import { Client } from 'pg';

beforeAll(async () => {
  const client = new Client();
  await client.connect();
  await client.query('BEGIN');
});

afterAll(async () => {
  const client = new Client();
  await client.query('ROLLBACK');
  await client.end();
});