import { eventActions, eventSelectors } from '@/bus/event';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const isLoading = useSelector(
    uiSelectors.getLoadings(['event_by_day', 'new_event']),
  );

  const eventsByDate = useSelector(eventSelectors.getSubItems);
  const newEvents = useSelector(eventSelectors.getNewItems);

  const [active, setActive] = useState(new Date().toISOString().split('T')[0]);
  const [isOpenedMenu, setIsOpenedMenu] = useState(false);
  const [childId, setChildId] = useState<number | null>(null);

  const bootstrapNewEvents = useCallback(() => {
    dispatch(eventActions.fetchNewItemsAsync({}));
  }, []);

  const bootstrapEventsByDate = useCallback(() => {
    if (active) {
      dispatch(
        eventActions.fetchSubItemsAsync({
          startDate: active,
          endDate: active,
          myKidId: childId || undefined,
        }),
      );
    }
  }, [active, childId]);

  // useEffect(() => {
  //   bootstrapNewEvents();
  // }, [bootstrapNewEvents]);

  useEffect(() => {
    bootstrapEventsByDate();
  }, [bootstrapEventsByDate]);

  return {
    active,
    setActive,
    isOpenedMenu,
    setIsOpenedMenu,
    childId,
    setChildId,

    newEvents,
    eventsByDate,
    isLoading,
  };
};
