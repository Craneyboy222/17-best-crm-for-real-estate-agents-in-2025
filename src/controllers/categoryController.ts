import { Request, Response } from 'express';
import { Category } from '../models/Category';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';

export const getCategories = async (req: Request, res: Response) => {
    try {
        const categories = await Category.findAll();
        res.status(200).json(categories);
    } catch (error) {
        logger.error('Error retrieving categories:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const createCategory = async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const category = await Category.create(req.body);
        res.status(201).json(category);
    } catch (error) {
        logger.error('Error creating category:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const getCategoryById = async (req: Request, res: Response) => {
    const categoryId = req.params.id;
    try {
        const category = await Category.findByPk(categoryId);
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }
        res.status(200).json(category);
    } catch (error) {
        logger.error(`Error retrieving category with ID ${categoryId}:`, error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const updateCategory = async (req: Request, res: Response) => {
    const categoryId = req.params.id;
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const category = await Category.findByPk(categoryId);
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }
        await category.update(req.body);
        res.status(200).json(category);
    } catch (error) {
        logger.error(`Error updating category with ID ${categoryId}:`, error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

export const deleteCategory = async (req: Request, res: Response) => {
    const categoryId = req.params.id;
    try {
        const category = await Category.findByPk(categoryId);
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }
        await category.destroy();
        res.status(204).send();
    } catch (error) {
        logger.error(`Error deleting category with ID ${categoryId}:`, error);
        res.status(500).json({ error: 'Internal server error' });
    }
};