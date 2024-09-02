import { ErrorType } from '@/types';
import { isAxiosError } from 'axios';

export const getTypedError = (e: unknown, message?: string): ErrorType => {
  if (!isAxiosError<ErrorType>(e))
    return {
      error: {
        isInternalError: true,
        message:
          'We are sorry that something went wrong on our end. Please try again later or contact us for assistance.',
      },
    };

  if (e.code === 'ERR_NETWORK') {
    return {
      error: {
        isInternalError: true,
        message:
          "Oops! Something went wrong, probably because you're offline. Please try again later or contact us for assistance. ",
      },
    };
  }

  if (!e.response?.data) {
    return {
      error: {
        isInternalError: true,
        message:
          'We are sorry that something went wrong on our end. Please try again later or contact us for assistance.',
      },
    };
  }

  if (e.response?.status >= 500) {
    return {
      error: {
        isInternalError: true,
        message:
          'We are sorry that something went wrong on our end. Please try again later or contact us for assistance.',
      },
    };
  }

  if (message) {
    return {
      error: {
        isInternalError: false,
        message,
      },
    };
  }

  return {
    ...e.response.data,
    error: {
      ...e.response.data.error,
      isInternalError: false,
    },
  };
};
