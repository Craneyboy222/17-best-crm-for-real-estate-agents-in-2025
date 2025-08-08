import { useState } from 'react';

interface ValidationResult {
  isValid: boolean;
  error: string | null;
}

export function useValidation() {
  const [validationResult, setValidationResult] = useState<ValidationResult>({ isValid: true, error: null });

  const validate = (value: string, rules: Array<(value: string) => string | null>) => {
    for (let rule of rules) {
      const error = rule(value);
      if (error) {
        setValidationResult({ isValid: false, error });
        return;
      }
    }
    setValidationResult({ isValid: true, error: null });
  };

  return {
    ...validationResult,
    validate
  };
}