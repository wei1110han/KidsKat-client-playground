import { friendSelectors } from '@/bus/friend';
import { useCallback } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const items = useSelector(friendSelectors.getFullItems);

  // const bootstrap = useCallback(() => {}, [])

  return { items };
};
