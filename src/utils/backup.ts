import { exec } from 'child_process';
import logger from './logger';

export const backupDatabase = (backupPath: string) => {
  const command = `pg_dump --no-owner --no-acl -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -d ${process.env.DB_NAME} > ${backupPath}`;
  exec(command, (err, stdout, stderr) => {
    if (err) {
      logger.error('Error during database backup', { err, stderr });
      throw err;
    }
    logger.info('Database backup completed successfully');
  });
};
