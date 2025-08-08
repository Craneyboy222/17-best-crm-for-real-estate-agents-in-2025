import { query } from './database';

export const seedDatabase = async (sql: string) => {
  try {
    await query(sql);
    console.log('Database seeded successfully');
  } catch (err) {
    console.error('Seeding failed:', err);
  }
};