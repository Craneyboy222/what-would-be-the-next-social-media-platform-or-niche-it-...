import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { UserService } from '../services/userService';
import { Logger } from '../utils/logger';

const userService = new UserService();

export class UserController {
  public async getUsers(req: Request, res: Response): Promise<void> {
    try {
      const users = await userService.getAllUsers();
      res.status(200).json(users);
    } catch (error) {
      Logger.error('Error fetching users', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async createUser(req: Request, res: Response): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const user = await userService.createUser(req.body);
      res.status(201).json(user);
    } catch (error) {
      Logger.error('Error creating user', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async getUser(req: Request, res: Response): Promise<void> {
    try {
      const user = await userService.getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(200).json(user);
    } catch (error) {
      Logger.error('Error fetching user', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async updateUser(req: Request, res: Response): Promise<void> {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const updatedUser = await userService.updateUser(req.params.id, req.body);
      if (!updatedUser) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(200).json(updatedUser);
    } catch (error) {
      Logger.error('Error updating user', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async deleteUser(req: Request, res: Response): Promise<void> {
    try {
      const success = await userService.deleteUser(req.params.id);
      if (!success) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(204).send();
    } catch (error) {
      Logger.error('Error deleting user', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}
