import { eventActions, eventSelectors } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { uiSelectors } from '@/bus/ui';
import { UseScrollReturn } from '@/hooks';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

const ALL = { name: 'All', id: 0 };

interface Args {
  dates: UseScrollReturn['dates'];
}

export const useData = ({ dates }: Args) => {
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
    const startDate = dates[0].weeks[0][0].date;
    const endDate = dates[2].weeks[dates[2].weeks.length - 1][6].date;

    // const _dates = dates[1];

    // if (!dates) return null;

    // const { weeks } = _dates;

    // const { date: startDate } = weeks[0][0];
    // const { date: endDate } = weeks[weeks.length - 1][6];

    return { endDate, startDate };
  }, [dates]);

  const onBootstrap = useCallback(() => {
    if (!range) return;
    dispatch(
      eventActions.fetchMainItemsAsync({
        ...range,
        myKidId: selectedChild.id || undefined,
      }),
    );
  }, [range]);

  useEffect(() => {
    onBootstrap();
  }, [onBootstrap]);

  return { kids, selectedChild, setSelectedChild, isLoading, events };
};
