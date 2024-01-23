import { dateActions } from '@/bus/date';
import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { inviteSelectors } from '@/bus/invite';
import { refreshSelectors } from '@/bus/refresh';
import { uiSelectors } from '@/bus/ui';

import { generateCalendarDays, getDateRange } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import moment from 'moment';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

const ALL = { name: 'All', id: 0 };

export const useData = () => {
  const dispatch = useAppDispatch();

  const today = useSelector(refreshSelectors.getDate);
  const isLoading = useSelector(uiSelectors.getLoading('event'));
  const events = useSelector(eventSelectors.getMainItems);
  const invites = useSelector(inviteSelectors.getItems);

  const [selectedChild, setSelectedChild] = useState(ALL);
  const [currentDate, setCurrentDate] = useState(moment().local());

  const family = useSelector(familySelectors.getMyDetail);

  const kids = useMemo(
    () => [ALL, ...(family?.kids || []), { name: 'Friends', id: -1 }],
    [family],
  );

  const range = useMemo(() => getDateRange(currentDate.toISOString()), []);

  useEffect(() => {
    dispatch(dateActions.saveCalendar(today));
  }, [today]);

  const onBootstrap = useCallback(() => {
    if (!range) return;

    // dispatch(
    //   eventActions.fetchMainItemsAsync({
    //     ...range,
    //     myKidId: selectedChild.id || undefined,
    //   }),
    // );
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
    currentDate,
    month,
    invites,
  };
};
