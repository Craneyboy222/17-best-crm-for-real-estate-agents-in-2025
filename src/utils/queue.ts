import Bull from 'bull';

const jobQueue = new Bull('jobQueue');

export function addJob(data: any) {
  jobQueue.add(data);
}

export function processJob(callback: Function) {
  jobQueue.process(async (job, done) => {
    try {
      await callback(job.data);
      done();
    } catch (error) {
      done(error);
    }
  });
}