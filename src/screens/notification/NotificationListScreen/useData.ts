import { familyActions } from '@/bus/family';
import { notificationActions, notificationSelectors } from '@/bus/notification';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useActionMiddleware, useAppDispatch, useQueryRefresh } from '@/hooks';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const items = useSelector(notificationSelectors.getGeneralItems);
  const isLoading = useSelector(
    uiSelectors.getLoadings(['notification', 'invite_actions']),
  );

  useQueryRefresh({
    fetcher: familyActions.fetchDetailAsync,
    params: useMemo(() => ({}), []),
  });

  const onClearAll = useActionMiddleware(async () => {
    const response = await dispatch(
      notificationActions.removeItemsAsync({}),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
      });
    }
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

  return { items, isLoading, onClearAll, onRemove };
};
