import { childActions, childSelectors } from '@/bus/child';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoading('child'));
  const items = useSelector(childSelectors.getItems);

  const bootstrap = useCallback(() => {
    dispatch(childActions.fetchItemsAsync({}));
  }, [dispatch]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return { items, isLoading };
};
