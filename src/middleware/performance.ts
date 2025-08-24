import { Request, Response, NextFunction } from 'express';
import { performance } from 'perf_hooks';
import { Logger } from 'winston';

const logger = new Logger();

export const performanceMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const start = performance.now();
  res.on('finish', () => {
    const duration = performance.now() - start;
    logger.info(`Request to ${req.path} took ${duration}ms`);
  });
  next();
};