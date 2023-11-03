import { eventActions, eventSelectors } from '@/bus/event';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { generateWeekDays } from './components/WeekCalendarWidget/helpers';
import { familySelectors } from '@/bus/family';

export const useData = () => {
  const dispatch = useAppDispatch();

  const isLoading = useSelector(
    uiSelectors.getLoadings(['event_by_day', 'new_event']),
  );

  const eventsByDate = useSelector(eventSelectors.getSubItems);
  const newEvents = useSelector(eventSelectors.getNewItems);
  const myFamily = useSelector(familySelectors.getMyDetail);

  const [active, setActive] = useState(new Date().toISOString().split('T')[0]);
  const [isOpenedMenu, setIsOpenedMenu] = useState(false);
  const [childId, setChildId] = useState<number | null>(null);

  const bootstrapNewEvents = useCallback(() => {
    dispatch(eventActions.fetchNewItemsAsync({}));
  }, []);

  const bootstrapEventsByDate = useCallback(() => {
    if (active) {
      const week = generateWeekDays(new Date().toISOString());

      const [first] = week;
      const last = week[week.length - 1];

      dispatch(
        eventActions.fetchSubItemsAsync({
          startDate: first,
          endDate: last,
          myKidId: childId || undefined,
        }),
      );
    }
  }, [childId]);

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
    myFamily,
  };
};
