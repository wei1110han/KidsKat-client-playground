import { ErrorType } from '@/types';
import { isAxiosError } from 'axios';

export const getTypedError = (e: unknown, message?: string): ErrorType => {
  if (!isAxiosError<ErrorType>(e))
    return {
      error: {
        message:
          'We are sorry that something went wrong on our end. Please try again later or contact us for assistance.',
      },
    };

  if (!e.response?.data) {
    return {
      error: {
        message:
          'We are sorry that something went wrong on our end. Please try again later or contact us for assistance.',
      },
    };
  }

  if (e.response?.status >= 500) {
    return {
      error: {
        message:
          'We are sorry that something went wrong on our end. Please try again later or contact us for assistance.',
      },
    };
  }

  if (message) {
    return {
      error: {
        message,
      },
    };
  }

  return e.response.data;
};
