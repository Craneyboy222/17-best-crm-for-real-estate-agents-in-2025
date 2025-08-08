/**
 * Validation-related types
 */

/**
 * Represents validation errors
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Represents a response containing validation errors
 */
export interface ValidationResponse {
  errors: ValidationError[];
}