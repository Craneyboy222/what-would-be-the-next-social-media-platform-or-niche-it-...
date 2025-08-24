import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import adminAuthMiddleware from '../middlewares/adminAuth';
import { getUsers, deleteUser, getPosts, deletePost } from '../controllers/adminController';
import { logger } from '../utils/logger';

const router = express.Router();

// Middleware for admin authentication and authorization
router.use(adminAuthMiddleware);

// Error handling middleware
const errorHandler = (fn: Function) => (req: Request, res: Response, next: NextFunction) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// Route to get all users
router.get('/users', errorHandler(async (req: Request, res: Response) => {
  const users = await getUsers();
  res.status(200).json(users);
}));

// Route to delete a specific user
router.delete('/users/:id', [param('id').isInt()], errorHandler(async (req: Request, res: Response) => {
  validationResult(req).throw();
  const userId = parseInt(req.params.id, 10);
  await deleteUser(userId);
  res.status(204).send();
}));

// Route to get all posts
router.get('/posts', errorHandler(async (req: Request, res: Response) => {
  const posts = await getPosts();
  res.status(200).json(posts);
}));

// Route to delete a specific post
router.delete('/posts/:id', [param('id').isInt()], errorHandler(async (req: Request, res: Response) => {
  validationResult(req).throw();
  const postId = parseInt(req.params.id, 10);
  await deletePost(postId);
  res.status(204).send();
}));

// Global error handler
router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  logger.error(err);
  if (err.array) {
    return res.status(400).json({ errors: err.array() });
  }
  res.status(500).json({ error: 'Internal Server Error' });
});

export default router;
