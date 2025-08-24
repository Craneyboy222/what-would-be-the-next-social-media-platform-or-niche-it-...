/* Validation types */

/**
 * Represents validation rules for a field.
 */
export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
}

/**
 * Represents validation errors for a field.
 */
export interface ValidationError {
  field: string;
  error: string;
}