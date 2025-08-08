import Queue from 'bull';

const jobQueue = new Queue('jobQueue');

// Function to add job to queue
export const addJobToQueue = async (jobData: any) => {
  try {
    await jobQueue.add(jobData);
    console.log('Job added to queue');
  } catch (error) {
    console.error('Error adding job to queue:', error);
  }
};

// Process jobs
jobQueue.process(async (job) => {
  try {
    // Process job
    console.log('Processing job', job.data);
  } catch (error) {
    console.error('Error processing job:', error);
  }
});