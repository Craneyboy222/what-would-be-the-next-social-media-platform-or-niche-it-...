import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { Logger } from '../utils/logger';

const authService = new AuthService();

export class AuthController {
  public async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;
      const token = await authService.login(email, password);
      res.status(200).json({ token });
    } catch (error) {
      Logger.error('Error during login', error);
      res.status(401).json({ error: 'Invalid credentials' });
    }
  }

  public async register(req: Request, res: Response): Promise<void> {
    try {
      const user = await authService.register(req.body);
      res.status(201).json(user);
    } catch (error) {
      Logger.error('Error during registration', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  public async logout(req: Request, res: Response): Promise<void> {
    try {
      // Implement logout logic, e.g., token invalidation
      res.status(200).json({ message: 'Logged out successfully' });
    } catch (error) {
      Logger.error('Error during logout', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}
