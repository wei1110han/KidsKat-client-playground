interface IAPError {
  code: string;
  message: string;
  domain: string;
}

export const isIAPError = (error: unknown): error is IAPError =>
  error !== null &&
  typeof error === 'object' &&
  'message' in error &&
  'domain' in error &&
  'code' in error;
