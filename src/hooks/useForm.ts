import { useState } from 'react';

export interface FormState<T> {
  values: T;
  errors: { [key in keyof T]?: string };
}

export const useForm = <T,>(initialValues: T) => {
  const [formState, setFormState] = useState<FormState<T>>({ values: initialValues, errors: {} });

  const handleChange = (field: keyof T, value: any) => {
    setFormState((prev) => ({ ...prev, values: { ...prev.values, [field]: value } }));
  };

  const handleBlur = (field: keyof T) => {
    // Add validation logic here
  };

  return { ...formState, handleChange, handleBlur };
};