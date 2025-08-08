import pool from './database';

export const seedDatabase = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Add seeding logic here, e.g., inserting initial data
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};