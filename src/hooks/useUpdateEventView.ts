import { useSelector } from 'react-redux';
import { useCallback } from 'react';

import { useAppDispatch } from '@/hooks';
import { Event, eventActions } from '@/bus/event';
import { familySelectors } from '@/bus/family';

export const useUpdateEventView = () => {
  const dispatch = useAppDispatch();

  const myFamily = useSelector(familySelectors.getMyDetail);

  const onViewEventItem = useCallback(
    (event: Event.Item | undefined | null, callback?: () => void) => {
      if (
        event?.id &&
        !event?.viewed &&
        !(event?.hostFamily === myFamily?.id)
      ) {
        dispatch(eventActions.viewItemAsync(event.id));
        if (callback) setTimeout(callback, 300);
      } else {
        callback && callback();
      }
    },
    [myFamily],
  );

  return { onViewEventItem };
};
