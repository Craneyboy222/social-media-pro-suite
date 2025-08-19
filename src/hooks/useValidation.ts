import { useState } from 'react';

interface ValidationResult {
  isValid: boolean;
  errors: { [key: string]: string };
}

export const useValidation = <T,>(validate: (values: T) => ValidationResult) => {
  const [errors, setErrors] = useState<{ [key in keyof T]?: string }>({});

  const validateValues = (values: T) => {
    const result = validate(values);
    setErrors(result.errors);
    return result.isValid;
  };

  return { validateValues, errors };
};