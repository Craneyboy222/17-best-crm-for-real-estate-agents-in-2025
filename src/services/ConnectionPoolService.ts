import { Pool } from 'pg';
import { databaseConfig } from '../config';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool(databaseConfig);
  }

  public getPool() {
    return this.pool;
  }
}

export default new ConnectionPoolService();