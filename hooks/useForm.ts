"use client";

import { useState, type ChangeEvent } from "react";

export type FormErrors<T> = Partial<Record<keyof T, string>>;

export type FormFieldElement =
  | HTMLInputElement
  | HTMLSelectElement
  | HTMLTextAreaElement;

export interface UseFormResult<T extends Record<keyof T, string>> {
  values: T;
  errors: FormErrors<T>;
  setErrors: (errors: FormErrors<T>) => void;
  handleChange: (
    field: keyof T,
  ) => (event: ChangeEvent<FormFieldElement>) => void;
  reset: () => void;
}

export function useForm<T extends Record<keyof T, string>>(
  initialValues: T,
): UseFormResult<T> {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<FormErrors<T>>({});

  function handleChange(field: keyof T) {
    return (event: ChangeEvent<FormFieldElement>) => {
      const value = event.target.value;
      setValues((prev) => {
        const next = { ...prev };
        next[field] = value as T[keyof T];
        return next;
      });
      setErrors((prev) => {
        if (!(field in prev)) {
          return prev;
        }
        const next = { ...prev };
        delete next[field];
        return next;
      });
    };
  }

  function reset() {
    setValues(initialValues);
    setErrors({});
  }

  return { values, errors, setErrors, handleChange, reset };
}
