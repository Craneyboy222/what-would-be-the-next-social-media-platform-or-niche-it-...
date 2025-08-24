import Redis from 'ioredis';
import logger from '../utils/logger';

const redisClient = new Redis();

class CacheService {
  async setCache(key: string, value: string, expireTime: number): Promise<void> {
    try {
      await redisClient.set(key, value, 'EX', expireTime);
      logger.info(`Cache set for key ${key}`);
    } catch (error) {
      logger.error('Error setting cache: ', error);
      throw error;
    }
  }

  async getCache(key: string): Promise<string | null> {
    try {
      const value = await redisClient.get(key);
      return value;
    } catch (error) {
      logger.error('Error getting cache: ', error);
      throw error;
    }
  }
}

export default new CacheService();