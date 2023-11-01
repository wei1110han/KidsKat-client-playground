import { friendActions, friendSelectors } from '@/bus/friend';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();
  const items = useSelector(friendSelectors.getFullItems);
  const isLoading = useSelector(uiSelectors.getLoading('friend'));

  const bootstrap = useCallback(() => {
    dispatch(friendActions.fetchItemsAsync({}));
  }, []);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return { items, isLoading };
};
