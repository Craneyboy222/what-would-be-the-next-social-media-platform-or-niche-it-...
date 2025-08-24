import { Request, Response } from 'express';
import { Review } from '../models/review';
import { logger } from '../utils/logger';

export const reviewService = {
  async createReview(req: Request, res: Response) {
    try {
      const { userId, productId, content } = req.body;
      const newReview = await Review.create({ userId, productId, content });
      res.status(201).json(newReview);
    } catch (error) {
      logger.error('Error creating review:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
  async getReview(req: Request, res: Response) {
    try {
      const review = await Review.findByPk(req.params.id);
      if (!review) {
        return res.status(404).json({ error: 'Review not found' });
      }
      res.json(review);
    } catch (error) {
      logger.error('Error retrieving review:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
  // Additional review-related methods like updateReview, deleteReview can be added here
};
