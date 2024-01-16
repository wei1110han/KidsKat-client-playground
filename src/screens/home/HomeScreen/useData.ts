import { eventActions, eventSelectors } from '@/bus/event';
import { uiSelectors } from '@/bus/ui';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { generateWeekDays } from './components/WeekCalendarWidget/helpers';
import { familySelectors } from '@/bus/family';
import { inviteSelectors } from '@/bus/invite';
import { dateActions } from '@/bus/date';
import moment from 'moment-timezone';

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

  const invites = useSelector(inviteSelectors.getItems);

  const family = useSelector(familySelectors.getMyDetail);

  useEffect(() => {
    setPage(0);
  }, [childId]);

  const bootstrapNewEvents = useCallback(() => {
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

  useEffect(() => {
    bootstrapEventsByDate();
  }, [bootstrapEventsByDate]);

  const child = useMemo(
    () => family?.kids.find(({ id }) => id === childId),
    [family, childId],
  );

  useEffect(() => {
    dispatch(dateActions.saveHome(active));
  }, [active]);

  const _newEvents = useMemo(
    () =>
      newEvents.filter(event => !moment(new Date(event.startDate)).isBefore()),
    [newEvents],
  );

  return {
    active,
    setActive,
    isOpenedMenu,
    setIsOpenedMenu,
    childId,
    setChildId,
    setPage,
    newEvents: _newEvents,
    eventsByDate,
    isLoading,
    myFamily,
    child,
    invites,
  };
};
