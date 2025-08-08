import { AuditEvent } from '../types/security';

export const logAuditEvent = (event: AuditEvent) => {
  console.log(`${new Date().toISOString()} - ${event.userId} - ${event.action} - ${event.details}`);
  // Here you would typically log to a file or external logging service
};