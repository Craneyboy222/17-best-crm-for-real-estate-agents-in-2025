import NodeCache from 'node-cache';

const cache = new NodeCache();

export function setCache(key: string, value: any, ttl: number) {
  cache.set(key, value, ttl);
}

export function getCache(key: string): any {
  return cache.get(key);
}

export function deleteCache(key: string) {
  cache.del(key);
}