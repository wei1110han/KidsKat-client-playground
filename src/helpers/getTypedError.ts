import { ErrorType } from '@/types';
import { isAxiosError } from 'axios';

export const getTypedError = (e: unknown): ErrorType => {
  if (!isAxiosError<ErrorType>(e))
    return {
      error: {
        message: 'Unknown',
      },
    };

  if (!e.response?.data) {
    return {
      error: {
        message: 'Unknown',
      },
    };
  }

  return e.response.data;
};
