import { FieldError } from 'react-hook-form';

interface Error {
  number: FieldError;
}

export const isPhoneError = (error: unknown): error is Error =>
  error !== null && typeof error === 'object' && 'number' in error;
