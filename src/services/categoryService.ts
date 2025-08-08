import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class CategoryService {
  static async createCategory(name: string) {
    try {
      const result = await pool.query('INSERT INTO categories (name) VALUES ($1) RETURNING *', [name]);
      return result.rows[0];
    } catch (error) {
      Logger.error('Error creating category', error);
      throw new Error('Error creating category');
    }
  }

  static async getCategoryById(id: number) {
    try {
      const result = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
      return result.rows[0];
    } catch (error) {
      Logger.error('Error retrieving category', error);
      throw new Error('Error retrieving category');
    }
  }
}