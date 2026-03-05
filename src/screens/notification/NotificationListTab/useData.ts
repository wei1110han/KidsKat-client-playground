import { Event, eventActions } from '@/bus/event';
import { familyActions } from '@/bus/family';
import { uiActions } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useActionMiddleware, useAppDispatch, useQueryRefresh } from '@/hooks';
import { useMemo } from 'react';

import { notificationActions } from '@/bus/notification';

export const useData = () => {
  const dispatch = useAppDispatch();

  useQueryRefresh({
    fetcher: familyActions.fetchDetailAsync,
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

        try {
          const response = await dispatch(
            eventActions.fetchDetailAsync({ id: event.id, withoutLoading: true }),
          ).unwrap();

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
        } finally {
          dispatch(
            uiActions.toggleLoader({
              loading: false,
              name: 'event',
              global: true,
            }),
          );
        }
      }
    };

  return { onRemove, onOpenEvent };
};
