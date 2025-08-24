import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { Product } from '../models/product';
import { validateProduct, validateProductId } from '../validators/productValidator';
import { logger } from '../utils/logger';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: Number(process.env.DB_PORT),
});

// Middleware for product authentication
const authenticateProduct = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).send({ error: 'Authentication required' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    req.body.user = decoded;
    next();
  } catch (error) {
    return res.status(401).send({ error: 'Invalid token' });
  }
};

// Error handling middleware
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message);
  res.status(500).send({ error: 'Internal Server Error' });
};

// Service to create a new product
export const createProduct = async (req: Request, res: Response) => {
  try {
    const { error } = validateProduct(req.body);
    if (error) {
      return res.status(400).send({ error: error.details[0].message });
    }
    const { name, description, price } = req.body;
    const client = await pool.connect();
    const result = await client.query(
      'INSERT INTO products (name, description, price, created_at) VALUES ($1, $2, $3, NOW()) RETURNING *',
      [name, description, price]
    );
    client.release();
    return res.status(201).send(result.rows[0]);
  } catch (error) {
    return errorHandler(error, req, res, () => {});
  }
};

// Service to get a product by ID
export const getProductById = async (req: Request, res: Response) => {
  try {
    const { error } = validateProductId(req.params);
    if (error) {
      return res.status(400).send({ error: error.details[0].message });
    }
    const productId = req.params.id;
    const client = await pool.connect();
    const result = await client.query('SELECT * FROM products WHERE id = $1', [productId]);
    client.release();
    if (result.rows.length === 0) {
      return res.status(404).send({ error: 'Product not found' });
    }
    return res.status(200).send(result.rows[0]);
  } catch (error) {
    return errorHandler(error, req, res, () => {});
  }
};

// Service to update a product
export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { error: idError } = validateProductId(req.params);
    const { error: bodyError } = validateProduct(req.body);
    if (idError || bodyError) {
      return res.status(400).send({ error: idError?.details[0].message || bodyError?.details[0].message });
    }
    const productId = req.params.id;
    const { name, description, price } = req.body;
    const client = await pool.connect();
    const result = await client.query(
      'UPDATE products SET name = $1, description = $2, price = $3 WHERE id = $4 RETURNING *',
      [name, description, price, productId]
    );
    client.release();
    if (result.rows.length === 0) {
      return res.status(404).send({ error: 'Product not found' });
    }
    return res.status(200).send(result.rows[0]);
  } catch (error) {
    return errorHandler(error, req, res, () => {});
  }
};

// Service to delete a product
export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { error } = validateProductId(req.params);
    if (error) {
      return res.status(400).send({ error: error.details[0].message });
    }
    const productId = req.params.id;
    const client = await pool.connect();
    const result = await client.query('DELETE FROM products WHERE id = $1 RETURNING *', [productId]);
    client.release();
    if (result.rows.length === 0) {
      return res.status(404).send({ error: 'Product not found' });
    }
    return res.status(200).send(result.rows[0]);
  } catch (error) {
    return errorHandler(error, req, res, () => {});
  }
};

export default {
  authenticateProduct,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
};
