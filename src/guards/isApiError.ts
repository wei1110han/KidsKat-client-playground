import { ErrorType } from '@/types';

export const isApiError = (error: unknown): error is ErrorType =>
  error !== null && typeof error === 'object' && 'error' in error;
