import cron from 'node-cron';
import { exec } from 'child_process';

// Backup service with automated scheduling
class BackupService {
  constructor() {
    this.scheduleBackup();
  }

  private scheduleBackup() {
    cron.schedule('0 0 * * *', () => {
      console.log('Running scheduled database backup');
      this.performBackup();
    });
  }

  private performBackup() {
    const backupCommand = 'pg_dump -U myuser mydatabase > backup.sql';
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        console.error(`Backup error: ${error.message}`);
        return;
      }
      if (stderr) {
        console.error(`Backup stderr: ${stderr}`);
        return;
      }
      console.log('Database backup completed successfully');
    });
  }
}

export default new BackupService();