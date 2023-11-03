import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';

import { generateCalendarDays } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { addDays, endOfMonth, startOfMonth } from 'date-fns';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { getDateRange } from './helpers';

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

  const range = useMemo(
    () => getDateRange(currentDate.toISOString()),
    [currentDate],
  );

  const onBootstrap = useCallback(() => {
    if (!range) return;
    console.log({
      ...range,
      myKidId: selectedChild.id || undefined,
    });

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
