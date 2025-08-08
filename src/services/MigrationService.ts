import { Pool } from 'pg';
import { databaseConfig } from '../config';
import { runMigrations } from '../lib/migrations';

class MigrationService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(databaseConfig);
  }

  public async migrate() {
    try {
      await runMigrations(this.pool);
      console.log('Migrations applied successfully');
    } catch (err) {
      console.error('Migration error:', err);
      throw err;
    }
  }
}

export default new MigrationService();