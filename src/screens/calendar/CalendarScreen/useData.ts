import { dateActions } from '@/bus/date';
import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { notificationSelectors } from '@/bus/notification';
import { refreshSelectors } from '@/bus/refresh';
import { uiSelectors } from '@/bus/ui';

import {
  generateCalendarDays,
  getDateRange,
  groupEventsByDate,
} from '@/helpers';
import { useAppDispatch, useQueryRefresh } from '@/hooks';
import moment from 'moment';

import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

const ALL = { name: 'All', id: 0 };

export const useData = () => {
  const dispatch = useAppDispatch();

  const today = useSelector(refreshSelectors.getDate);
  const isLoading = useSelector(uiSelectors.getLoading('event'));
  const events = useSelector(eventSelectors.getMainItems);

  const notifications = useSelector(notificationSelectors.getFriendshipItems);

  const [selectedChild, setSelectedChild] = useState(ALL);
  const [currentDate, setCurrentDate] = useState(moment().local());

  const family = useSelector(familySelectors.getMyDetail);

  const kids = useMemo(
    () => [ALL, ...(family?.kids || []), { name: 'Friends', id: -1 }],
    [family],
  );

  const filteredEvents = useMemo(
    () =>
      !selectedChild.id
        ? events
        : events.filter(
            ({ hostKids, guestKids }) =>
              guestKids.some(({ id }) => id === selectedChild.id) ||
              hostKids.some(({ id }) => id === selectedChild.id),
          ),
    [events, selectedChild],
  );

  const eventsObject = useMemo(
    () => groupEventsByDate(filteredEvents),
    [filteredEvents],
  );

  const range = useMemo(
    () => getDateRange(currentDate.toISOString()),
    [currentDate],
  );

  useEffect(() => {
    dispatch(dateActions.saveCalendar(today));
  }, [today]);

  useQueryRefresh({
    fetcher: eventActions.fetchMainItemsAsync,
    params: useMemo(
      () => ({
        ...range,
      }),
      [range, selectedChild],
    ),
  });

  const month = useMemo(() => {
    return {
      date: currentDate,
      weeks: generateCalendarDays(currentDate.toISOString()),
    };
  }, [currentDate]);

  return {
    kids,
    selectedChild,
    setSelectedChild,
    isLoading,
    events: eventsObject,
    setCurrentDate,
    currentDate,
    month,
    notifications,
  };
};
