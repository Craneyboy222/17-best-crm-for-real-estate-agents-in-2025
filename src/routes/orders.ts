import express from 'express';
import { body, param, validationResult } from 'express-validator';
import { authenticateUser, authorizeUser } from '../middleware/auth';
import { createOrder, getOrder, getOrders, updateOrder, deleteOrder } from '../controllers/orderController';
import { Order } from '../types/order';

const router = express.Router();

// Middleware to handle validation errors
const handleValidationErrors = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// GET /api/orders - Retrieve all orders
router.get('/', authenticateUser, authorizeUser('view_orders'), async (req, res) => {
  try {
    const orders = await getOrders();
    res.status(200).json(orders);
  } catch (error) {
    console.error('Error retrieving orders:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/orders - Create a new order
router.post(
  '/',
  authenticateUser,
  authorizeUser('create_order'),
  body('productId').isInt().withMessage('Product ID must be an integer'),
  body('quantity').isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const orderData: Order = req.body;
      const newOrder = await createOrder(orderData);
      res.status(201).json(newOrder);
    } catch (error) {
      console.error('Error creating order:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// GET /api/orders/:id - Retrieve a specific order
router.get(
  '/:id',
  authenticateUser,
  authorizeUser('view_orders'),
  param('id').isInt().withMessage('Order ID must be an integer'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const order = await getOrder(orderId);
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(200).json(order);
    } catch (error) {
      console.error('Error retrieving order:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// PUT /api/orders/:id - Update a specific order
router.put(
  '/:id',
  authenticateUser,
  authorizeUser('update_order'),
  param('id').isInt().withMessage('Order ID must be an integer'),
  body('quantity').optional().isInt({ gt: 0 }).withMessage('Quantity must be a positive integer'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const updatedData: Partial<Order> = req.body;
      const updatedOrder = await updateOrder(orderId, updatedData);
      if (!updatedOrder) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(200).json(updatedOrder);
    } catch (error) {
      console.error('Error updating order:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// DELETE /api/orders/:id - Delete a specific order
router.delete(
  '/:id',
  authenticateUser,
  authorizeUser('delete_order'),
  param('id').isInt().withMessage('Order ID must be an integer'),
  handleValidationErrors,
  async (req, res) => {
    try {
      const orderId = parseInt(req.params.id, 10);
      const success = await deleteOrder(orderId);
      if (!success) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.status(204).send();
    } catch (error) {
      console.error('Error deleting order:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
