import { Request, Response } from 'express';
import { Order, OrderStatus } from '../models/order';
import { User } from '../models/user';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

class OrderService {

  // Create a new order
  async createOrder(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { userId, products } = req.body;
      const user = await User.findById(userId);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const order = new Order({
        userId,
        products,
        status: OrderStatus.Pending,
        createdAt: new Date(),
      });

      await order.save();

      logger.info(`Order ${order.id} created for user ${userId}`);
      res.status(201).json(order);
    } catch (error) {
      logger.error('Error creating order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Get order details
  async getOrderById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const order = await Order.findById(id);

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      logger.info(`Order ${id} retrieved`);
      res.json(order);
    } catch (error) {
      logger.error('Error retrieving order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Update order status
  async updateOrderStatus(req: Request, res: Response) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const { status } = req.body;

      const order = await Order.findById(id);

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      order.status = status;
      await order.save();

      logger.info(`Order ${id} status updated to ${status}`);
      res.json(order);
    } catch (error) {
      logger.error('Error updating order status', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Delete an order
  async deleteOrder(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const order = await Order.findByIdAndDelete(id);

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      logger.info(`Order ${id} deleted`);
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting order', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
}

export const orderService = new OrderService();
