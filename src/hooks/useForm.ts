import { useState } from 'react';

interface FormState<T> {
  values: T;
  errors: { [key in keyof T]?: string };
}

export function useForm<T extends Record<string, any>>(initialValues: T) {
  const [formState, setFormState] = useState<FormState<T>>({ values: initialValues, errors: {} });

  const handleChange = (key: keyof T) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setFormState((prevState) => ({
      ...prevState,
      values: { ...prevState.values, [key]: value }
    }));
  };

  const handleSubmit = (callback: (values: T) => void) => (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    callback(formState.values);
  };

  return {
    ...formState,
    handleChange,
    handleSubmit
  };
}