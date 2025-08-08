import Redis from 'ioredis';

const redis = new Redis();

// Function to set cache
export const setCache = async (key: string, value: any, ttl: number) => {
  try {
    await redis.set(key, JSON.stringify(value), 'EX', ttl);
    console.log(`Cache set for ${key}`);
  } catch (error) {
    console.error('Error setting cache:', error);
  }
};

// Function to get cache
export const getCache = async (key: string) => {
  try {
    const data = await redis.get(key);
    console.log(`Cache retrieved for ${key}`);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting cache:', error);
    return null;
  }
};