/* Backup configuration */

export const BACKUP_CONFIG = {
  frequency: 'daily',
  time: '03:00',
  location: 's3://enterprise-app-backups/',
  retentionPeriod: 30, // days
  encryption: true,
  encryptionKey: process.env.BACKUP_ENCRYPTION_KEY || 'default-key'
};