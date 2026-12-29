import { createClient } from 'redis';
import { logger } from '@buyuldawevv/logger';

export const redis = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
});

redis.on('error', (error: Error) => {
  logger({ message: `[REDIS ERROR] ${error}` })
});


export const connectRedis = (): void => {
  void (async () => {
    try {
      if (!redis.isOpen) {
        await redis.connect();
      }

      logger({
        message: redis.isReady
          ? "Redis connected successfully"
          : "Redis connection is open but not ready",
        type: redis.isReady ? "success" : "warn",
      });
    } catch (error) {
      logger({
        message: `Redis connection failed: ${String(error)}`,
        type: "error",
      });
    }
  })();
};