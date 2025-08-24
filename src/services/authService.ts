import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import { config } from 'dotenv';
import { CustomError } from '../utils/customError';
import { validateLoginRequest, validateRegisterRequest } from '../validators/authValidators';

config();

const pool = new Pool();
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';
const SALT_ROUNDS = 10;

interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  created_at: Date;
}

class AuthService {
  public static async register(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { error } = validateRegisterRequest(req.body);
      if (error) throw new CustomError(error.details[0].message, 400);

      const { username, email, password } = req.body;
      const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

      const result = await pool.query(
        'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *',
        [username, email, hashedPassword]
      );

      const user: User = result.rows[0];
      const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' });

      res.status(201).json({ token, user: { id: user.id, username: user.username, email: user.email } });
    } catch (error) {
      next(error);
    }
  }

  public static async login(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { error } = validateLoginRequest(req.body);
      if (error) throw new CustomError(error.details[0].message, 400);

      const { email, password } = req.body;
      const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

      if (result.rowCount === 0) throw new CustomError('Invalid email or password', 401);

      const user: User = result.rows[0];
      const isPasswordValid = await bcrypt.compare(password, user.password_hash);

      if (!isPasswordValid) throw new CustomError('Invalid email or password', 401);

      const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '1h' });
      res.json({ token, user: { id: user.id, username: user.username, email: user.email } });
    } catch (error) {
      next(error);
    }
  }

  public static authenticateToken(req: Request, res: Response, next: NextFunction): void {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) return res.sendStatus(403);
      req.user = decoded;
      next();
    });
  }
}

export default AuthService;
