import { query } from './database';
import logger from './logger';

export const seedDatabase = async (seedData: string) => {
  try {
    await query(seedData);
    logger.info('Database seeding completed successfully');
  } catch (err) {
    logger.error('Database seeding failed', err);
    throw err;
  }
};
