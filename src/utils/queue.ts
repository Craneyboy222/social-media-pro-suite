import Bull from 'bull';
import { Logger } from './logger';

const queue = new Bull('task-queue');

export const addToQueue = async (task: any) => {
  try {
    await queue.add(task);
    Logger.info('Task added to queue');
  } catch (error) {
    Logger.error('Failed to add task to queue', error);
  }
};

export const processQueue = () => {
  queue.process(async (job) => {
    try {
      // Process job
      Logger.info(`Processing job with id: ${job.id}`);
    } catch (error) {
      Logger.error(`Failed to process job with id: ${job.id}`, error);
    }
  });
};