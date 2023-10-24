import { eventActions, eventSelectors } from '@/bus/event';
import { DateObject, Day } from '@/hooks';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

interface Args {
  id?: number;
  dates: DateObject[];
}

export const useData = ({ id, dates }: Args) => {
  const dispatch = useAppDispatch();

  const events = useSelector(eventSelectors.getFriendsItems);

  const range = useMemo(() => {
    const _dates = dates[1];

    if (!dates) return null;

    const { weeks } = _dates;

    const { date: startDate } = weeks[0][0];
    const { date: endDate } = weeks[weeks.length - 1][6];

    return { endDate, startDate };
  }, [dates]);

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

  return { events };
};
