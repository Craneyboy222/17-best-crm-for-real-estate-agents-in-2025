import { Pool } from 'pg';
import { Review } from '../models/Review';

export class ReviewRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getReviewById(id: number): Promise<Review | null> {
    try {
      const result = await this.pool.query('SELECT * FROM reviews WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving review by ID:', error);
      throw new Error('Database error');
    }
  }

  async createReview(review: Review): Promise<void> {
    try {
      await this.pool.query('INSERT INTO reviews (product_id, user_id, rating, comment) VALUES ($1, $2, $3, $4)', [review.productId, review.userId, review.rating, review.comment]);
    } catch (error) {
      console.error('Error creating review:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating and deleting reviews
}