import { Queue, Job } from 'bull';

// Queue service with job processing
class QueueService {
  private queue: Queue;

  constructor() {
    this.queue = new Queue('task-queue');
    this.processJobs();
  }

  addJob(data: any) {
    this.queue.add(data);
  }

  private processJobs() {
    this.queue.process(async (job: Job) => {
      console.log('Processing job:', job.id);
      // Business logic for job processing
    });
  }
}

export default new QueueService();