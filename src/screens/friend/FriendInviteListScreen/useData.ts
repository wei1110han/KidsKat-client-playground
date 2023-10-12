import { inviteActions, inviteSelectors } from '@/bus/invite';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();
  const { incoming, outgoing } = useSelector(inviteSelectors.getItems);
  const isLoading = useSelector(uiSelectors.getLoading('sign_in'));

  const bootstrap = useCallback(() => {
    dispatch(inviteActions.bootstrapItemsAsync());
  }, []);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  return { isLoading, incoming, outgoing };
};
