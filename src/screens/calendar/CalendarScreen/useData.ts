import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';

import { generateCalendarDays } from '@/helpers';
import { useAppDispatch } from '@/store';
import {
  addDays,
  endOfMonth,
  format,
  getDay,
  startOfMonth,
  subDays,
} from 'date-fns';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

const ALL = { name: 'All', id: 0 };

export const useData = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const dispatch = useAppDispatch();

  const isLoading = useSelector(uiSelectors.getLoading('event'));
  const events = useSelector(eventSelectors.getMainItems);

  const [selectedChild, setSelectedChild] = useState(ALL);
  const family = useSelector(familySelectors.getMyDetail);

  const kids = useMemo(
    () => [ALL, ...(family?.kids || []), { name: 'Friends', id: -1 }],
    [family],
  );

  const range = useMemo(() => {
    const endDate = endOfMonth(new Date(currentDate));
    endDate.setDate(endDate.getDate() + 6 - endDate.getDay());

    const firstDayOfMonth = startOfMonth(new Date(currentDate));
    const daysToAdd = (-firstDayOfMonth.getDay() % 7) + 1;

    const startDate = addDays(firstDayOfMonth, daysToAdd);

    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0],
    };
  }, [currentDate]);

  const onBootstrap = useCallback(() => {
    if (!range) return;

    dispatch(
      eventActions.fetchMainItemsAsync({
        ...range,
        myKidId: selectedChild.id || undefined,
      }),
    );
  }, [range, selectedChild]);

  useEffect(() => {
    onBootstrap();
  }, [onBootstrap]);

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
    events,
    setCurrentDate,

    month,
  };
};
