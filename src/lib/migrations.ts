import { exec } from 'child_process';

export function handleMigration(): Promise<void> {
  return new Promise((resolve, reject) => {
    exec('npx sequelize-cli db:migrate', (error, stdout, stderr) => {
      if (error) {
        console.error('Migration error:', stderr);
        return reject('Failed to run migrations');
      }
      console.log('Migrations executed:', stdout);
      resolve();
    });
  });
}

export function handleRollback(): Promise<void> {
  return new Promise((resolve, reject) => {
    exec('npx sequelize-cli db:migrate:undo', (error, stdout, stderr) => {
      if (error) {
        console.error('Rollback error:', stderr);
        return reject('Failed to rollback migrations');
      }
      console.log('Rollback executed:', stdout);
      resolve();
    });
  });
}