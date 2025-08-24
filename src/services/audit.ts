import { Request } from 'express';

export const logSecurityEvent = (req: Request, event: string) => {
  // Implement your logging mechanism
  console.log(`${new Date().toISOString()} - ${event} - User: ${req.user?.id}`);
};