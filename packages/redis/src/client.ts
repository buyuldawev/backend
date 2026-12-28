import { logger } from '@buyuldawevv/logger';
import { createClient } from 'redis';

export const redis = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

redis.on('error', (error: Error) => {
    logger({message: `[REDIS ERROR] ${error}`})
});

export const connectRedis = async () => {
  if (!redis.isOpen) {
    await redis.connect();
  }
};