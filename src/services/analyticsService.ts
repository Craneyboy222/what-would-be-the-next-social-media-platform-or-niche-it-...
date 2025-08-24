import { Request, Response, NextFunction } from 'express';
import { Analytics } from '../models/analytics';
import logger from '../utils/logger';

class AnalyticsService {
  async trackEvent(userId: number, event: string, data: Object): Promise<void> {
    try {
      await Analytics.create({ userId, event, data });
      logger.info(`Event ${event} tracked for user ${userId}`);
    } catch (error) {
      logger.error('Error tracking event: ', error);
      throw error;
    }
  }

  async getUserAnalytics(userId: number): Promise<any> {
    try {
      const analytics = await Analytics.findAll({ where: { userId } });
      return analytics;
    } catch (error) {
      logger.error('Error retrieving user analytics: ', error);
      throw error;
    }
  }
}

export default new AnalyticsService();