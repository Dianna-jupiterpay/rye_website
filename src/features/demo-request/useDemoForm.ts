import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { submitDemoRequest } from '../../services/demoService.ts';
import type { DemoRequest } from '../../types/site';

export type DemoField = keyof DemoRequest;
export type DemoErrors = Partial<Record<DemoField, string>>;
export type DemoStatus = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY: DemoRequest = {
  name: '',
  store: '',
  email: '',
  phone: '',
  locations: '1',
  currentPos: '',
  message: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: DemoRequest): DemoErrors {
  const errors: DemoErrors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.store.trim()) errors.store = 'Please enter your store name.';
  if (!values.email.trim()) errors.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(values.email)) errors.email = 'That email doesn’t look right.';
  if (!values.phone.trim()) errors.phone = 'Please enter a phone number.';
  return errors;
}

export function useDemoForm() {
  const [values, setValues] = useState<DemoRequest>(EMPTY);
  const [errors, setErrors] = useState<DemoErrors>({});
  const [status, setStatus] = useState<DemoStatus>('idle');

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const field = e.target.name as DemoField;
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('submitting');
    const result = await submitDemoRequest(values);
    setStatus(result.ok ? 'success' : 'error');
    if (result.ok) setValues(EMPTY);
  };

  return { values, errors, status, handleChange, handleSubmit };
}
