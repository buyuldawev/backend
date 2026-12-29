import { createClient } from 'redis';
import { logger } from '@buyuldawevv/logger';

export const redis = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

redis.on('error', (error: Error) => {
    logger({message: `[REDIS ERROR] ${error}`})
});

export const connectRedis = async () => {
  if (!redis.isOpen) {
    const connector = await redis.connect();
    logger({message: `Redis connection status: ${connector}`, type: "info"})
  }
};