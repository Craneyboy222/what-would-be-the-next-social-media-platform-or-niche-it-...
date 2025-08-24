import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import { createProduct, getProduct, getProducts, updateProduct, deleteProduct } from '../controllers/products';
import { Product } from '../models/Product';

const router = express.Router();

// Error handling middleware
const handleErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/products - Retrieve list of products
router.get('/', authenticate, authorize('admin', 'user'), async (req: Request, res: Response) => {
  try {
    const products = await getProducts();
    res.status(200).json(products);
  } catch (error) {
    console.error('Error retrieving products:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// POST /api/products - Create a new product
router.post('/', 
  authenticate, 
  authorize('admin'), 
  body('name').isString().notEmpty(),
  body('price').isFloat({ gt: 0 }),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const product = await createProduct(req.body as Product);
      res.status(201).json(product);
    } catch (error) {
      console.error('Error creating product:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// GET /api/products/:id - Retrieve a specific product
router.get('/:id', 
  authenticate, 
  authorize('admin', 'user'), 
  param('id').isInt(),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const product = await getProduct(parseInt(req.params.id));
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(200).json(product);
    } catch (error) {
      console.error('Error retrieving product:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// PUT /api/products/:id - Update a specific product
router.put('/:id', 
  authenticate, 
  authorize('admin'), 
  param('id').isInt(),
  body('name').optional().isString().notEmpty(),
  body('price').optional().isFloat({ gt: 0 }),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const product = await updateProduct(parseInt(req.params.id), req.body as Partial<Product>);
      if (!product) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(200).json(product);
    } catch (error) {
      console.error('Error updating product:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// DELETE /api/products/:id - Delete a specific product
router.delete('/:id', 
  authenticate, 
  authorize('admin'), 
  param('id').isInt(),
  handleErrors,
  async (req: Request, res: Response) => {
    try {
      const success = await deleteProduct(parseInt(req.params.id));
      if (!success) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting product:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
