import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository<AuditLog> {
  constructor(pool: Pool) {
    super(pool, 'audit_logs');
  }

  async createAuditLog(auditLog: AuditLog): Promise<AuditLog> {
    try {
      const query = 'INSERT INTO audit_logs (user_id, action, details, timestamp) VALUES ($1, $2, $3, $4) RETURNING *';
      const values = [auditLog.user_id, auditLog.action, auditLog.details, auditLog.timestamp];
      const result = await this.pool.query(query, values);
      return result.rows[0];
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw new Error('Database error');
    }
  }

  // Add more audit log-specific methods as needed
}