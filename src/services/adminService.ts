import { Request, Response, NextFunction } from 'express';
import { User } from '../models/user';
import { Role } from '../models/role';
import logger from '../utils/logger';

class AdminService {
  async assignRole(userId: number, roleName: string): Promise<void> {
    try {
      const user = await User.findByPk(userId);
      if (!user) throw new Error('User not found');

      const role = await Role.findOne({ where: { name: roleName } });
      if (!role) throw new Error('Role not found');

      await user.addRole(role);
      logger.info(`Role ${roleName} assigned to user ${user.username}`);
    } catch (error) {
      logger.error('Error assigning role: ', error);
      throw error;
    }
  }

  async removeRole(userId: number, roleName: string): Promise<void> {
    try {
      const user = await User.findByPk(userId);
      if (!user) throw new Error('User not found');

      const role = await Role.findOne({ where: { name: roleName } });
      if (!role) throw new Error('Role not found');

      await user.removeRole(role);
      logger.info(`Role ${roleName} removed from user ${user.username}`);
    } catch (error) {
      logger.error('Error removing role: ', error);
      throw error;
    }
  }
}

export default new AdminService();