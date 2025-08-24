import { Request, Response } from 'express';
import { Notification } from '../models/notification';
import { logger } from '../utils/logger';

export const notificationService = {
  async createNotification(req: Request, res: Response) {
    try {
      const { userId, message } = req.body;
      const newNotification = await Notification.create({ userId, message });
      res.status(201).json(newNotification);
    } catch (error) {
      logger.error('Error creating notification:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
  async getNotifications(req: Request, res: Response) {
    try {
      const notifications = await Notification.findAll({ where: { userId: req.params.userId } });
      res.json(notifications);
    } catch (error) {
      logger.error('Error retrieving notifications:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
  // Additional notification-related methods like deleteNotification can be added here
};
