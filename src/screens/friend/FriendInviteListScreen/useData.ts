import { Invite, inviteActions, inviteSelectors } from '@/bus/invite';
import { notificationActions, notificationSelectors } from '@/bus/notification';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useActionMiddleware, useAppDispatch, useQueryRefresh } from '@/hooks';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const { outgoing } = useSelector(inviteSelectors.getItems);
  const notifications = useSelector(notificationSelectors.getFriendshipItems);

  const isLoading = useSelector(uiSelectors.getLoading('sign_in'));

  useQueryRefresh({
    fetcher: inviteActions.fetchItemsAsync,
    params: useMemo(() => ({ type: 'outgoing' } as Invite.ReqFetchItems), []),
  });
  useQueryRefresh({
    fetcher: notificationActions.fetchItemsAsync,
    params: useMemo(() => ({}), []),
  });

  const onRemove = useActionMiddleware(async (id: number) => {
    const response = await dispatch(
      notificationActions.removeItemAsync({ id }),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
      });
    }
  });

  return { isLoading, notifications, outgoing, onRemove };
};
