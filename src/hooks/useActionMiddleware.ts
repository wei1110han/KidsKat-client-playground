import { appSelectors } from '@/bus/app';
import { showToast } from '@/helpers';
import { useSelector } from 'react-redux';

export const useActionMiddleware = (callback: (arg: any) => void): any => {
  const isAPIConnected = useSelector(appSelectors.getIsAPIConnected);

  return (arg: any) => {
    if (isAPIConnected) {
      return callback(arg);
    }

    showToast({
      type: 'error',
      title:
        "Oops! Something went wrong, probably because you're offline. Please try again later or contact us for assistance.",
      props: {
        icon: 'dog',
      },
    });
  };
};
