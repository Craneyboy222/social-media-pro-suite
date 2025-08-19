/* Backup configuration */
export const BACKUP_CONFIG = {
  interval: '24h', // Backup frequency
  location: '/backups', // Backup storage location
  retentionPeriod: '30d', // Retain backups for 30 days
  encryption: true, // Enable encryption for backups
  encryptionKey: process.env.BACKUP_ENCRYPTION_KEY || 'defaultBackupKey', // Encryption key
  notificationEmail: 'admin@example.com' // Email for backup notifications
};