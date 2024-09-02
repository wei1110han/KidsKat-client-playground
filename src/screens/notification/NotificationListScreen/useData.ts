import { Event, eventActions, eventSelectors } from '@/bus/event';
import { familyActions } from '@/bus/family';
import { notificationActions, notificationSelectors } from '@/bus/notification';
import { uiActions, uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useActionMiddleware, useAppDispatch, useQueryRefresh } from '@/hooks';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const events = useSelector(eventSelectors.getList);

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

  const onOpenEvent =
    (open: () => void, event: Event.Detail | null) => async () => {
      if (event) {
        dispatch(
          uiActions.toggleLoader({
            loading: true,
            name: 'event',
            global: true,
          }),
        );

        const response = await dispatch(
          eventActions.fetchDetailAsync({ id: event.id, withoutLoading: true }),
        ).unwrap();

        dispatch(
          uiActions.toggleLoader({
            loading: false,
            name: 'event',
            global: true,
          }),
        );
        if (!isApiError(response)) {
          if (response.status === 'CANCELED') {
            return showToast({
              title: 'This event has been canceled.',
              type: 'error',
              props: {
                icon: 'dog',
              },
            });
          }

          return open();
        }

        return showToast({
          title: 'This event has been canceled.',
          type: 'error',
          props: {
            icon: 'dog',
          },
        });
      }
    };

  return { items, isLoading, onClearAll, onRemove, onOpenEvent };
};
