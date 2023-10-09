import { childActions, childSelectors } from '@/bus/child';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();
  const children = useSelector(childSelectors.getItems);

  const bootstrap = useCallback(() => {
    dispatch(childActions.fetchItemsAsync({}));
  }, []);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return { children };
};
