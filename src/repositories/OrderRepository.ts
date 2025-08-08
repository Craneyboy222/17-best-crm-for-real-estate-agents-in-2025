import { Pool } from 'pg';
import { Order } from '../models/Order';

export class OrderRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getOrderById(id: number): Promise<Order | null> {
    try {
      const result = await this.pool.query('SELECT * FROM orders WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving order by ID:', error);
      throw new Error('Database error');
    }
  }

  async createOrder(order: Order): Promise<void> {
    try {
      await this.pool.query('INSERT INTO orders (user_id, total, status) VALUES ($1, $2, $3)', [order.userId, order.total, order.status]);
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating and deleting orders
}