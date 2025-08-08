/**
 * User types and interfaces
 */

/**
 * Represents a user in the application
 */
export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
}

/**
 * Represents a user profile with additional metadata
 */
export interface UserProfile extends User {
  createdAt: Date;
  updatedAt: Date;
}