import { Child } from '@/bus/child';
import { dateActions } from '@/bus/date';
import { eventActions, eventSelectors } from '@/bus/event';
import { refreshSelectors } from '@/bus/refresh';
import { uiSelectors } from '@/bus/ui';
import { getMe } from '@/bus/user/selectors';

import {
  generateCalendarDays,
  getDateRange,
  groupEventsByDate,
} from '@/helpers';
import { useAppDispatch, useQueryRefresh } from '@/hooks';
import moment from 'moment';

import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { CalendarViewMode } from '@/types';
import {
  buildSelectedFriendIds,
  filterEventsByFriendIds,
} from '@/helpers/filterEventsByFriendIds';

const ALL = { name: 'All', id: 0 };

export const useData = () => {
  const dispatch = useAppDispatch();

  const today = useSelector(refreshSelectors.getDate);
  const isLoadingEvent = useSelector(uiSelectors.getLoading('event'));
  const isLoadingEventByDate = useSelector(
    uiSelectors.getLoadings(['event_by_day', 'new_event']),
  );
  const isLoading = isLoadingEvent || isLoadingEventByDate;
  const events = useSelector(eventSelectors.getMainItems);
  const user = useSelector(getMe);
  const eventsByDate = useSelector(eventSelectors.getEventsByDate);

  const [currentDate, setCurrentDate] = useState(moment().local());
  const [active, setActive] = useState(today);
  const [selectedFriends, setSelectedFriends] = useState<Child.Item[]>([]);
  const [switchMode, setSwitchMode] = useState<CalendarViewMode>(
    CalendarViewMode.Week,
  );
  const [openedEventId, setOpenedEventId] = useState<number | null>(null);

  const eventsObject = useMemo(() => groupEventsByDate(events), [events]);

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
      [range],
    ),
  });

  const month = useMemo(() => {
    return {
      date: currentDate,
      weeks: generateCalendarDays(currentDate.toISOString()),
    };
  }, [currentDate]);

  const monthTitle = useMemo(() => {
    const isSameYear = currentDate.isSame(new Date(), 'year');
    return currentDate.format(isSameYear ? 'MMMM' : 'MMMM YYYY');
  }, [currentDate]);

  const handlePrevMonth = () => setCurrentDate(prev => prev.clone().subtract(1, 'month'));
  const handleNextMonth = () => setCurrentDate(prev => prev.clone().add(1, 'month'));

  const selectedFriendIds = useMemo(
    () => buildSelectedFriendIds(selectedFriends),
    [selectedFriends],
  );

  const filteredEventsByFriends = useMemo(() => {
    const sourceEvents =
      switchMode === CalendarViewMode.Week ? eventsByDate : eventsObject;

    return filterEventsByFriendIds(sourceEvents, selectedFriendIds);
  }, [eventsByDate, eventsObject, selectedFriendIds, switchMode]);

  return {
    isLoading,
    events: filteredEventsByFriends,
    setCurrentDate,
    month,
    eventsByDate: filteredEventsByFriends,
    active,
    setActive,
    userId: user?.id,
    selectedFriends,
    setSelectedFriends,
    switchMode,
    setSwitchMode,
    openedEventId,
    setOpenedEventId,
    monthTitle,
    handlePrevMonth,
    handleNextMonth,
  };
};
