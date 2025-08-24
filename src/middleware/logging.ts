import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

export const logger = morgan(':method :url :status :res[content-length] - :response-time ms');

export const logRequests = (req: Request, res: Response, next: NextFunction) => {
  console.log(`Request - Method: ${req.method}, URL: ${req.url}, IP: ${req.ip}`);
  next();
};
