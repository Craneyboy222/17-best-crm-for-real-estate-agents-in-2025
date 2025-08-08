import Redis from 'ioredis';

const redis = new Redis();

export const setCache = async (key: string, value: any, ttl: number = 3600) => {
  await redis.set(key, JSON.stringify(value), 'EX', ttl);
};

export const getCache = async (key: string) => {
  const cachedValue = await redis.get(key);
  return cachedValue ? JSON.parse(cachedValue) : null;
};

export const clearCache = async (key: string) => {
  await redis.del(key);
};

export default redis;