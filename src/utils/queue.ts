import Queue from 'bull';

const queue = new Queue('taskQueue');

export const addTaskToQueue = (task: any) => {
  try {
    queue.add(task);
  } catch (error) {
    console.error('Error adding task to queue:', error);
  }
};

export const processQueue = (processFunction: Function) => {
  queue.process(async (job, done) => {
    try {
      await processFunction(job.data);
      done();
    } catch (error) {
      console.error('Error processing queue task:', error);
      done(error);
    }
  });
};