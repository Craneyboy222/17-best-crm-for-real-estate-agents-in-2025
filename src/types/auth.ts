/**
 * Authentication-related types
 */

/**
 * Represents a JWT payload
 */
export interface JWTPayload {
  userId: number;
  email: string;
  iat: number;
  exp: number;
}

/**
 * Represents authentication credentials
 */
export interface Credentials {
  email: string;
  password: string;
}

/**
 * Authentication response
 */
export interface AuthResponse {
  token: string;
  user: User;
}