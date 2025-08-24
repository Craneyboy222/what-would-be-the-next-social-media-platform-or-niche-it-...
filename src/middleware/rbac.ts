import { Request, Response, NextFunction } from 'express';
import { Role, Permission } from '../types/auth';

export const authorize = (requiredPermissions: Permission[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userPermissions: Permission[] = req.user.permissions;
    const hasPermission = requiredPermissions.every(permission =>
      userPermissions.includes(permission)
    );

    if (!hasPermission) {
      return res.sendStatus(403);
    }
    next();
  };
};