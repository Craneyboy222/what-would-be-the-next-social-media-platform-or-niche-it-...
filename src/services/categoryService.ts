import { Request, Response } from 'express';
import { Category } from '../models/category';
import { logger } from '../utils/logger';

export const categoryService = {
  async createCategory(req: Request, res: Response) {
    try {
      const { name } = req.body;
      const newCategory = await Category.create({ name });
      res.status(201).json(newCategory);
    } catch (error) {
      logger.error('Error creating category:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
  async getCategory(req: Request, res: Response) {
    try {
      const category = await Category.findByPk(req.params.id);
      if (!category) {
        return res.status(404).json({ error: 'Category not found' });
      }
      res.json(category);
    } catch (error) {
      logger.error('Error retrieving category:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
  // Additional category-related methods like updateCategory, deleteCategory can be added here
};
