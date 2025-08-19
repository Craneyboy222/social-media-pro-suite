/* Validation types */

/**
 * Represents a validation error.
 */
export interface ValidationError {
  field: string;
  message: string;
}

/**
 * Result of validating a set of inputs.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}
