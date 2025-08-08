import { Pool } from 'pg';
import { Category } from '../models/Category';

export class CategoryRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getCategoryById(id: number): Promise<Category | null> {
    try {
      const result = await this.pool.query('SELECT * FROM categories WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving category by ID:', error);
      throw new Error('Database error');
    }
  }

  async createCategory(category: Category): Promise<void> {
    try {
      await this.pool.query('INSERT INTO categories (name, description) VALUES ($1, $2)', [category.name, category.description]);
    } catch (error) {
      console.error('Error creating category:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating and deleting categories
}