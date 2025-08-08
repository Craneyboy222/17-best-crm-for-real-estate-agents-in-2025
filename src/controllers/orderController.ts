import { Request, Response } from 'express';
import { Order } from '../models/Order';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

export const getOrders = async (req: Request, res: Response) => {
    try {
        const orders = await Order.findAll();
        res.status(200).json(orders);
    } catch (error) {
        logger.error('Error retrieving orders:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const createOrder = async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const order = await Order.create(req.body);
        res.status(201).json(order);
    } catch (error) {
        logger.error('Error creating order:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getOrderById = async (req: Request, res: Response) => {
    const orderId = req.params.id;
    try {
        const order = await Order.findByPk(orderId);
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }
        res.status(200).json(order);
    } catch (error) {
        logger.error(`Error retrieving order with ID ${orderId}:`, error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updateOrder = async (req: Request, res: Response) => {
    const orderId = req.params.id;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const order = await Order.findByPk(orderId);
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }
        await order.update(req.body);
        res.status(200).json(order);
    } catch (error) {
        logger.error(`Error updating order with ID ${orderId}:`, error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const deleteOrder = async (req: Request, res: Response) => {
    const orderId = req.params.id;
    try {
        const order = await Order.findByPk(orderId);
        if (!order) {
            return res.status(404).json({ error: 'Order not found' });
        }
        await order.destroy();
        res.status(204).send();
    } catch (error) {
        logger.error(`Error deleting order with ID ${orderId}:`, error);
        res.status(500).json({ error: 'Internal server error' });
    }
};