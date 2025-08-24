import express from 'express';
import { body, param } from 'express-validator';
import { authenticateToken, authorizeUser } from '../middleware/auth';
import { validateRequest } from '../middleware/validateRequest';
import { createOrder, getOrder, updateOrder, deleteOrder, listOrders } from '../controllers/orderController';

const router = express.Router();

// GET /api/orders - Retrieve list of orders
router.get('/', authenticateToken, authorizeUser(['admin', 'user']), listOrders);

// POST /api/orders - Create a new order
router.post(
  '/',
  authenticateToken,
  authorizeUser(['user']),
  [
    body('productId').isInt().withMessage('Product ID must be an integer'),
    body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer')
  ],
  validateRequest,
  createOrder
);

// GET /api/orders/:id - Retrieve a specific order
router.get(
  '/:id',
  authenticateToken,
  authorizeUser(['admin', 'user']),
  [
    param('id').isInt().withMessage('Order ID must be an integer')
  ],
  validateRequest,
  getOrder
);

// PUT /api/orders/:id - Update a specific order
router.put(
  '/:id',
  authenticateToken,
  authorizeUser(['user']),
  [
    param('id').isInt().withMessage('Order ID must be an integer'),
    body('quantity').optional().isInt({ gt: 0 }).withMessage('Quantity must be a positive integer')
  ],
  validateRequest,
  updateOrder
);

// DELETE /api/orders/:id - Delete a specific order
router.delete(
  '/:id',
  authenticateToken,
  authorizeUser(['admin']),
  [
    param('id').isInt().withMessage('Order ID must be an integer')
  ],
  validateRequest,
  deleteOrder
);

export default router;
