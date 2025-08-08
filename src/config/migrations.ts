import { Pool } from 'pg';
import path from 'path';
import { migrate } from 'postgres-migrations';
import { ENV } from './env';

const pool = new Pool({
  connectionString: ENV.DATABASE_URL,
  ssl: ENV.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

export const runMigrations = async () => {
  await migrate({ client: pool }, path.resolve(__dirname, '../migrations'));
};