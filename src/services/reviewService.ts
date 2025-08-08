import { Pool } from 'pg';
import { Logger } from '../utils/logger';

const pool = new Pool();

export class ReviewService {
  static async createReview(userId: number, productId: number, rating: number, comment: string) {
    try {
      const result = await pool.query('INSERT INTO reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *', [userId, productId, rating, comment]);
      return result.rows[0];
    } catch (error) {
      Logger.error('Error creating review', error);
      throw new Error('Error creating review');
    }
  }

  static async getReviewsByProductId(productId: number) {
    try {
      const result = await pool.query('SELECT * FROM reviews WHERE product_id = $1', [productId]);
      return result.rows;
    } catch (error) {
      Logger.error('Error retrieving reviews', error);
      throw new Error('Error retrieving reviews');
    }
  }
}