import { eventActions, eventSelectors } from '@/bus/event';
import { DateObject, generateCalendarDays } from '@/helpers';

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

  const range = useMemo(() => {
    const endDate = endOfMonth(new Date(currentDate));

    endDate.setDate(6 - endDate.getDay());

    const firstDayOfMonth = startOfMonth(new Date(currentDate));
    const daysToAdd = (-firstDayOfMonth.getDay() % 7) + 1;

    const startDate = addDays(firstDayOfMonth, daysToAdd);

    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
    };
  }, [currentDate]);

  const bootstrap = useCallback(() => {
    console.log(id && range);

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
