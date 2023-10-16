import { friendActions, friendSelectors } from '@/bus/friend';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const [modalState, setModalState] = useState({ visible: false, tag: null });

  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoading('friend'));
  const _items = useSelector(friendSelectors.getItems);
  const fullItems = useSelector(friendSelectors.getFullItems);

  const bootstrap = useCallback(() => {
    dispatch(friendActions.fetchItemsAsync({}));
  }, [dispatch]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return { items: fullItems, isLoading, modalState, setModalState };
};
