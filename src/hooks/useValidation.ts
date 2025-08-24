import { useState, useEffect } from 'react';

interface ValidationError {
  [key: string]: string;
}

export const useValidation = <T>(values: T, validate: (values: T) => ValidationError) => {
  const [errors, setErrors] = useState<ValidationError>({});

  useEffect(() => {
    setErrors(validate(values));
  }, [values, validate]);

  return errors;
};