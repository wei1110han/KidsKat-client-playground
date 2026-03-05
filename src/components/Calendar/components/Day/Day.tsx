import { EVENT_COLORS, Event } from '@/bus/event';
import { Typography } from '@/components/base';
import { TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EditIcon from '@/assets/icons/edit.svg';

import DotsIcon from '@/assets/icons/dots.svg';
import { useMemo } from 'react';
import palette from '@/themes/palettes/light.palette';
import { Day as DayInterface } from '@/helpers';

import { useSelector } from 'react-redux';
import { familySelectors } from '@/bus/family';
import { dateActions, dateSelectors } from '@/bus/date';
import { useAppDispatch } from '@/hooks';
import { dateHandler } from '@/lib';
import { refreshSelectors } from '@/bus/refresh';
import { OPACITY } from '@/constants';

interface Props {
  day: DayInterface;

  events: Event.Item[];

  weeksCount: number;
  subtrahend: number;
  onOpenFullSchedule: () => void;
  onPressOnEvent: (id: number) => void;
}

export const Day = ({
  events,
  day,
  weeksCount,
  subtrahend,
  onOpenFullSchedule,
  onPressOnEvent,
}: Props) => {
  const dispatch = useAppDispatch();
  const today = useSelector(refreshSelectors.getDate);

  const family = useSelector(familySelectors.getMyDetail);
  const selectedDate = useSelector(dateSelectors.getCalendar);

  const checkIsActive = (date: string) => selectedDate === date;
  const checkThatEventIsReplied = (event: Event.Detail) =>
    (event?.guestKids ?? []).some(
      ({ familyId, status }) => familyId === family?.id && status === 'COMING',
    );

  const { height } = useWindowDimensions();
  const { bottom, top } = useSafeAreaInsets();

  const isActive = checkIsActive(day.date);
  const styles = getStyles({
    isActive,
    isOutFromMonth: day.isOutFromMonth || false,
    weeksCount,
    height,
    offset: bottom + top,
    subtrahend,
  });

  const cutEvents = useMemo(
    () =>
      [...events]
        .sort(
          (prev, current) =>
            new Date(prev.startDate).getTime() -
            new Date(current.startDate).getTime(),
        )
        .slice(0, 3),
    [events],
  );

  const isMyEvent = (event: Event.Item) => event.hostFamily === family?.id;
  const isToday = today === day.date;

  const isPast = dateHandler.isPast(
    `${day.date}T23:59:59Z`,
    `${today}T00:00:00Z`,
  );

  return (
    <TouchableOpacity
      activeOpacity={OPACITY.ACTIVE}
      onPress={() => {
        !isPast && dispatch(dateActions.saveCalendar(day.date));
        if (cutEvents.length) {
          cutEvents.length > 1
            ? onOpenFullSchedule()
            : onPressOnEvent(cutEvents[0].id);
        }
      }}
      disabled={!cutEvents.length && isPast}
      style={styles.wrapper}>
      <View style={styles.content}>
        <Typography
          style={styles.label}
          color={isToday ? 'pink' : 'default'}
          type={isToday ? 'tagLabel' : 'caption'}>
          {isToday ? 'Today' : dateHandler.format(`${day.date}T00:00:00`, 'DD')}
        </Typography>

        <View style={styles.events}>
          {cutEvents.map((event) => (
            <View
              key={`${event.id}-${day.date}`}
              style={[
                styles.event,
                {
                  backgroundColor:
                    EVENT_COLORS[
                      !isMyEvent(event) && !checkThatEventIsReplied(event)
                        ? 'NOT_ACCEPTED'
                        : event.type
                    ],
                },
              ]}>
              {family?.id === event.hostFamily && (
                <EditIcon height={12} width={12} color={palette.text.white} />
              )}
            </View>
          ))}

          {events.length > 3 && (
            <View style={styles.dots}>
              <DotsIcon />
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
