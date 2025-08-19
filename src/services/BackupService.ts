import { exec } from 'child_process';

class BackupService {
  public async createBackup(): Promise<void> {
    return new Promise((resolve, reject) => {
      const backupCommand = 'pg_dump -U postgres -F c -b -v -f ./backup/backup.sqlc';
      exec(backupCommand, (error, stdout, stderr) => {
        if (error) {
          console.error('Backup error:', stderr);
          return reject('Failed to create backup');
        }
        console.log('Backup created:', stdout);
        resolve();
      });
    });
  }

  public async restoreBackup(): Promise<void> {
    return new Promise((resolve, reject) => {
      const restoreCommand = 'pg_restore -U postgres -d mydb -v ./backup/backup.sqlc';
      exec(restoreCommand, (error, stdout, stderr) => {
        if (error) {
          console.error('Restore error:', stderr);
          return reject('Failed to restore backup');
        }
        console.log('Backup restored:', stdout);
        resolve();
      });
    });
  }
}

export default new BackupService();