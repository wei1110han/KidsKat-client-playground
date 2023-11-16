import { eventActions, eventSelectors } from '@/bus/event';
import { DateObject, generateCalendarDays, getDateRange } from '@/helpers';

import { useAppDispatch } from '@/hooks';
import { addDays, endOfMonth, startOfMonth } from 'date-fns';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

interface Args {
  id?: number;
}

export const useData = ({ id }: Args) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const dispatch = useAppDispatch();

  const events = useSelector(eventSelectors.getFriendsItems);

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

  return { events, setCurrentDate, month };
};
