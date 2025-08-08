import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';

// Initialize the PostgreSQL client
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// TypeScript types
interface User {
  id: number;
  name: string;
  email: string;
}

interface Lead {
  id: number;
  userId: number;
  name: string;
  email: string;
  phone: string;
  status: string;
}

// Authentication middleware
const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as User;
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Unauthorized' });
  }
};

// Error handling middleware
const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: 'Internal Server Error' });
};

// Request validation middleware
const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Product Service
const ProductService = {
  async getLeads(req: Request, res: Response) {
    try {
      const { rows } = await pool.query('SELECT * FROM leads WHERE user_id = $1', [req.user.id]);
      res.json(rows);
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  },

  async createLead(req: Request, res: Response) {
    try {
      const { name, email, phone, status } = req.body;
      const { rows } = await pool.query(
        'INSERT INTO leads (user_id, name, email, phone, status, created_at, updated_at) VALUES ($1, $2, $3, $4, $5, NOW(), NOW()) RETURNING *',
        [req.user.id, name, email, phone, status]
      );
      res.status(201).json(rows[0]);
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  },

  async updateLead(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { name, email, phone, status } = req.body;
      const { rows } = await pool.query(
        'UPDATE leads SET name = $1, email = $2, phone = $3, status = $4, updated_at = NOW() WHERE id = $5 AND user_id = $6 RETURNING *',
        [name, email, phone, status, id, req.user.id]
      );
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Lead not found' });
      }
      res.json(rows[0]);
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  },

  async deleteLead(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { rowCount } = await pool.query('DELETE FROM leads WHERE id = $1 AND user_id = $2', [id, req.user.id]);
      if (rowCount === 0) {
        return res.status(404).json({ error: 'Lead not found' });
      }
      res.status(204).send();
    } catch (err) {
      errorHandler(err, req, res, () => {});
    }
  },
};

export { authenticate, validate, ProductService };