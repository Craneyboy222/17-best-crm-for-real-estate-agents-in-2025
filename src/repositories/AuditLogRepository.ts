import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';

export class AuditLogRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getAuditLogById(id: number): Promise<AuditLog | null> {
    try {
      const result = await this.pool.query('SELECT * FROM audit_logs WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving audit log by ID:', error);
      throw new Error('Database error');
    }
  }

  async createAuditLog(auditLog: AuditLog): Promise<void> {
    try {
      await this.pool.query('INSERT INTO audit_logs (user_id, action, timestamp) VALUES ($1, $2, $3)', [auditLog.userId, auditLog.action, auditLog.timestamp]);
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating and deleting audit logs
}