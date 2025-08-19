import { query } from './database';
import logger from './logger';

export const runMigration = async (migrationScript: string) => {
  try {
    await query(migrationScript);
    logger.info('Migration ran successfully');
  } catch (err) {
    logger.error('Migration failed', err);
    throw err;
  }
};

export const rollbackMigration = async (rollbackScript: string) => {
  try {
    await query(rollbackScript);
    logger.info('Rollback ran successfully');
  } catch (err) {
    logger.error('Rollback failed', err);
    throw err;
  }
};
