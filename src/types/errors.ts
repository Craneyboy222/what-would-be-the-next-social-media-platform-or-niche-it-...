/* Error types */

/**
 * Represents a generic error structure.
 */
export interface GenericError {
  message: string;
  code?: number;
}

/**
 * Represents a not found error.
 */
export interface NotFoundError extends GenericError {
  resource: string;
}

/**
 * Represents a validation error.
 */
export interface ValidationError extends GenericError {
  fieldErrors: ValidationError[];
}