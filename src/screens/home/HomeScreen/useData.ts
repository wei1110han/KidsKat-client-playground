import { eventActions, eventSelectors } from '@/bus/event';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { generateWeekDays } from './components/WeekCalendarWidget/helpers';
import { familySelectors } from '@/bus/family';
import { useFocusEffect } from '@react-navigation/native';

const LIMIT = 5;

export const useData = () => {
  const dispatch = useAppDispatch();

  const [page, setPage] = useState(0);

  const isLoading = useSelector(
    uiSelectors.getLoadings(['event_by_day', 'new_event']),
  );

  const eventsByDate = useSelector(eventSelectors.getSubItems);
  const newEvents = useSelector(eventSelectors.getNewItems);
  const myFamily = useSelector(familySelectors.getMyDetail);

  const [active, setActive] = useState(new Date().toISOString().split('T')[0]);
  const [isOpenedMenu, setIsOpenedMenu] = useState(false);
  const [childId, setChildId] = useState<number | null>(null);

  const refresh = useSelector(uiSelectors.getRefresh('new_events'));

  useEffect(() => {
    setPage(0);
  }, [childId]);

  const bootstrapNewEvents = useCallback(() => {
    console.log(page);

    dispatch(
      eventActions.fetchNewItemsAsync({
        offset: page * LIMIT,
        limit: LIMIT,
        myKidId: childId || undefined,
      }),
    );
  }, [childId, page]);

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

  useEffect(() => {
    bootstrapNewEvents();
  }, [bootstrapNewEvents]);

  // useEffect(() => {
  //   console.log(refresh);

  //   if (refresh === 'new_events') {
  //     bootstrapNewEvents();
  //   }
  // }, [bootstrapNewEvents, refresh]);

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
    setPage,
    newEvents,
    eventsByDate,
    isLoading,
    myFamily,
  };
};
