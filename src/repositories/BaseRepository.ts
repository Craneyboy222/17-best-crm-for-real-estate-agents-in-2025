import { Pool } from 'pg';

export class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  protected async query<T>(text: string, params: any[]): Promise<T[]> {
    try {
      const result = await this.pool.query<T>(text, params);
      return result.rows;
    } catch (error) {
      console.error('Error executing query:', error);
      throw new Error('Database error');
    }
  }

  // Additional utility methods for transactions, etc.
}