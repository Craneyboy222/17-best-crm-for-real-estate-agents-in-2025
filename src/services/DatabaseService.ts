import { Pool } from 'pg';
import { databaseConfig } from '../config';

class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(databaseConfig);
  }

  public async query(text: string, params: any[]) {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res;
    } catch (err) {
      console.error('Database query error:', err);
      throw err;
    } finally {
      client.release();
    }
  }

  public async transaction(callback: (client: PoolClient) => Promise<void>) {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      await callback(client);
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      console.error('Transaction error:', err);
      throw err;
    } finally {
      client.release();
    }
  }
}

export default new DatabaseService();