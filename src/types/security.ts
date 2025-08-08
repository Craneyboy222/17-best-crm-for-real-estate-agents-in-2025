export interface AuditEvent {
  userId: number;
  action: string;
  details: string;
}