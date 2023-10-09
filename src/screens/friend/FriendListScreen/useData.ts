import { friendActions, friendSelectors } from '@/bus/friend';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoading('friend'));
  const items = useSelector(friendSelectors.getItems);

  const bootstrap = useCallback(() => {
    dispatch(friendActions.fetchItemsAsync({}));
  }, [dispatch]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return { items, isLoading };
};
