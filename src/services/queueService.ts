import Bull from 'bull';
import logger from '../utils/logger';

const jobQueue = new Bull('jobQueue', {
  redis: { port: 6379, host: '127.0.0.1' }
});

class QueueService {
  async addJob(data: Object): Promise<void> {
    try {
      await jobQueue.add(data);
      logger.info('Job added to queue');
    } catch (error) {
      logger.error('Error adding job to queue: ', error);
      throw error;
    }
  }

  processJobs(): void {
    jobQueue.process(async (job) => {
      logger.info('Processing job: ', job.data);
      // Add job processing logic here
    });
  }
}

export default new QueueService();