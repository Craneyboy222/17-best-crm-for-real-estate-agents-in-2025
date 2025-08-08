import { Pool } from 'pg';
import { Logger } from './logger';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT)
});

export const query = async (text: string, params?: any[]) => {
  const start = Date.now();
  try {
    const res = await pool.query(text, params);
    const duration = Date.now() - start;
    Logger.info('executed query', { text, duration, rows: res.rowCount });
    return res;
  } catch (err) {
    Logger.error('error executing query', { text, err });
    throw err;
  }
};

export const closePool = async () => {
  await pool.end();
};