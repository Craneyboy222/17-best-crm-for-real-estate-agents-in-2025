import { Pool } from 'pg';
import { Product } from '../models/Product';

export class ProductRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getProductById(id: number): Promise<Product | null> {
    try {
      const result = await this.pool.query('SELECT * FROM products WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving product by ID:', error);
      throw new Error('Database error');
    }
  }

  async createProduct(product: Product): Promise<void> {
    try {
      await this.pool.query('INSERT INTO products (name, description, price) VALUES ($1, $2, $3)', [product.name, product.description, product.price]);
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating and deleting products
}