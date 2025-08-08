import { Pool } from 'pg';
import { User } from '../models/User';

export class UserRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getUserById(id: number): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM users WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error retrieving user by ID:', error);
      throw new Error('Database error');
    }
  }

  async createUser(user: User): Promise<void> {
    try {
      await this.pool.query('INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)', [user.name, user.email, user.passwordHash]);
    } catch (error) {
      console.error('Error creating user:', error);
      throw new Error('Database error');
    }
  }

  // Additional methods for updating and deleting users
}