import { dateSelectors, dateActions } from '@/bus/date';
import { familySelectors } from '@/bus/family';
import { refreshSelectors } from '@/bus/refresh';
import { useAppDispatch } from '@/hooks';
import { dateHandler } from '@/lib';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { Event } from '@/bus/event';
import { Day } from '@/helpers';

interface Args {
  day: Day;
  events: Event.Item[];
  onOpenFullSchedule: () => void;
  onPressOnEvent: (id: number) => void;
}

export const useData = ({
  events,
  day,
  onOpenFullSchedule,
  onPressOnEvent,
}: Args) => {
  const dispatch = useAppDispatch();

  const today = useSelector(refreshSelectors.getDate);
  const family = useSelector(familySelectors.getMyDetail);
  const selectedDate = useSelector(dateSelectors.getCalendar);

  const isMyEvent = (event: Event.Item) => event.hostFamily === family?.id;
  const checkThatEventIsReplied = ({ guestKids = [] }: Event.Detail) =>
    guestKids.some(
      ({ familyId, status }) => familyId === family?.id && status === 'COMING',
    );

  const isActive = selectedDate === day.date;
  const isToday = today === day.date;
  const isPast = dateHandler.isPast(
    `${day.date}T23:59:59Z`,
    `${today}T00:00:00Z`,
  );

  const dateToDisplay = isToday
    ? 'Today'
    : dateHandler.format(`${day.date}T00:00:00`, 'DD');

  const cutEvents = useMemo(
    () =>
      events
        .toSorted(
          (prev, current) =>
            new Date(prev.startDate).getTime() -
            new Date(current.startDate).getTime(),
        )
        .slice(0, 3),
    [events],
  );

  const handleDayPress = () => {
    if (!isPast) {
      dispatch(dateActions.saveCalendar(day.date));
    }

    if (!cutEvents.length) return;

    if (cutEvents.length === 1) {
      onPressOnEvent(cutEvents[0].id);
      return;
    }

    onOpenFullSchedule();
  };

  return {
    checkThatEventIsReplied,
    isActive,
    isMyEvent,
    isToday,
    isPast,
    cutEvents,
    handleDayPress,
    dateToDisplay,
  };
};
