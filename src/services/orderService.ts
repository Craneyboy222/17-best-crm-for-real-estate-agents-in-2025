import { Request, Response, NextFunction } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Order } from '../models/order';
import { validateOrder, validateOrderId } from '../validators/orderValidators';
import { verifyToken } from '../middlewares/authMiddleware';
import { logger } from '../utils/logger';

// Order Management Service
class OrderService {
  // Create a new order
  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validateOrder(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const newOrder = new Order({
        id: uuidv4(),
        ...req.body,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      await newOrder.save();
      res.status(201).json(newOrder);
    } catch (err) {
      logger.error('Error creating order', err);
      next(err);
    }
  }

  // Retrieve all orders
  async getAllOrders(req: Request, res: Response, next: NextFunction) {
    try {
      const orders = await Order.find();
      res.status(200).json(orders);
    } catch (err) {
      logger.error('Error retrieving orders', err);
      next(err);
    }
  }

  // Retrieve a specific order
  async getOrderById(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validateOrderId(req.params.id);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const order = await Order.findById(req.params.id);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      res.status(200).json(order);
    } catch (err) {
      logger.error('Error retrieving order', err);
      next(err);
    }
  }

  // Update a specific order
  async updateOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validateOrder(req.body);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const order = await Order.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
      });

      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      res.status(200).json(order);
    } catch (err) {
      logger.error('Error updating order', err);
      next(err);
    }
  }

  // Delete a specific order
  async deleteOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const { error } = validateOrderId(req.params.id);
      if (error) {
        return res.status(400).json({ error: error.details[0].message });
      }

      const order = await Order.findByIdAndDelete(req.params.id);
      if (!order) {
        return res.status(404).json({ message: 'Order not found' });
      }

      res.status(200).json({ message: 'Order deleted successfully' });
    } catch (err) {
      logger.error('Error deleting order', err);
      next(err);
    }
  }
}

export const orderService = new OrderService();
