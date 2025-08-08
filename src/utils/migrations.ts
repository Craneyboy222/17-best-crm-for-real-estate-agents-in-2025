import { query } from './database';

export const runMigration = async (sql: string) => {
  try {
    await query(sql);
    console.log('Migration ran successfully');
  } catch (err) {
    console.error('Migration failed:', err);
  }
};

export const createMigrationTable = async () => {
  const sql = `CREATE TABLE IF NOT EXISTS migrations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    run_on TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  );`;
  await runMigration(sql);
};