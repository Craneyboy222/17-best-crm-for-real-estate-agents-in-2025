/**
 * API-related types
 */

/**
 * Represents a paginated response
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

/**
 * Common API response structure
 */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}