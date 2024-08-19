import { eventActions, eventSelectors } from '@/bus/event';
import {
  DateObject,
  generateCalendarDays,
  getDateRange,
  groupEventsByDate,
} from '@/helpers';

import { useAppDispatch } from '@/hooks';
import moment from 'moment';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

interface Args {
  id?: number;
}

export const useData = ({ id }: Args) => {
  const [currentDate, setCurrentDate] = useState(moment().local());

  const dispatch = useAppDispatch();

  const events = useSelector(eventSelectors.getFriendsItems);

  const eventsObject = useMemo(() => groupEventsByDate(events), [events]);

  const range = useMemo(
    () => getDateRange(currentDate.toISOString()),
    [currentDate],
  );

  const bootstrap = useCallback(() => {
    if (id && range) {
      dispatch(
        eventActions.fetchFriendsItemsAsync({ ...range, friendKidId: id }),
      );
    }
  }, [range, id]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const month = useMemo(() => {
    return {
      date: currentDate,
      weeks: generateCalendarDays(currentDate.toISOString()),
    };
  }, [currentDate]);

  return { events: eventsObject, setCurrentDate, month };
};
