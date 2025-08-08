/**
 * Error handling types
 */

/**
 * Represents a generic error response
 */
export interface ErrorResponse {
  success: false;
  message: string;
  errorCode: number;
}

/**
 * Represents a not found error
 */
export interface NotFoundError extends ErrorResponse {
  resource: string;
  resourceId: number;
}