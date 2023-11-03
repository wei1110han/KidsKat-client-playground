import {
  Notification,
  notificationActions,
  notificationSelectors,
} from '@/bus/notification';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect } from 'react';
import { useSelector } from 'react-redux';

const ITEMS: Notification.Item[] = [
  { id: 0, type: 'CANCELED_EVENT' },
  { id: 1, type: 'CREATED_EVENT' },
  { id: 2, type: 'NEW_INCOMING_REQUEST' },
  { id: 3, type: 'REPLIED_EVENT' },
  { id: 4, type: 'REQUEST_ACCEPTED' },
  { id: 5, type: 'REQUEST_NOT_ACCEPTED' },
  { id: 6, type: 'UPDATED_EVENT' },
];

export const useData = () => {
  const dispatch = useAppDispatch();

  const items = useSelector(notificationSelectors.getItems);
  const isLoading = useSelector(
    uiSelectors.getLoadings(['notification', 'invite_actions']),
  );

  const bootstrap = useCallback(() => {
    dispatch(notificationActions.fetchItemsAsync({}));
  }, []);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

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

  console.log(items);

  return { items, isLoading, onClearAll, onRemove };
};
