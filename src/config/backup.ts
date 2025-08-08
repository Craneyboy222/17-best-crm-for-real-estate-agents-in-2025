/* Backup configuration */

export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  time: '02:00', // 24-hour format
  retentionPeriod: 30, // Days to keep backups
  storageLocation: 's3://your-backup-bucket', // Backup storage location
  encryption: true, // Enable backup encryption
  compression: true // Enable backup compression
};

export const BACKUP_ERROR_CODES = {
  NO_STORAGE_LOCATION: 'BACKUP_NO_STORAGE_LOCATION',
  ENCRYPTION_FAILED: 'BACKUP_ENCRYPTION_FAILED',
  COMPRESSION_FAILED: 'BACKUP_COMPRESSION_FAILED',
  RETENTION_POLICY_ERROR: 'BACKUP_RETENTION_POLICY_ERROR'
};