import { familyActions } from '@/bus/family';
import { notificationActions, notificationSelectors } from '@/bus/notification';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch, useQueryRefresh } from '@/hooks';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const items = useSelector(notificationSelectors.getItems);
  const isLoading = useSelector(
    uiSelectors.getLoadings(['notification', 'invite_actions']),
  );

  useQueryRefresh({
    fetcher: notificationActions.fetchItemsAsync,
    params: useMemo(() => ({}), []),
  });

  useQueryRefresh({
    fetcher: familyActions.fetchDetailAsync,
    params: useMemo(() => ({}), []),
  });

  const onClearAll = async () => {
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
  };

  const onRemove = async (id: number) => {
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
  };

  return { items, isLoading, onClearAll, onRemove };
};
