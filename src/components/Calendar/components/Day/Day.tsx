import { EVENT_COLORS, Event } from '@/bus/event';
import { Typography } from '@/components/base';
import { TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EditIcon from '@/assets/icons/edit.svg';

import DotsIcon from '@/assets/icons/dots.svg';
import { IconButton } from '@/components/buttons';
import { memo, useMemo } from 'react';
import palette from '@/themes/palettes/light.palette';
import { Day as DayInterface } from '@/helpers';

import { useSelector } from 'react-redux';
import { familySelectors } from '@/bus/family';
import { dateActions, dateSelectors } from '@/bus/date';
import { useAppDispatch } from '@/hooks';
import { dateHandler } from '@/lib';
import { refreshSelectors } from '@/bus/refresh';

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

  console.log(today);

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={() => dispatch(dateActions.saveCalendar(day.date))}
      disabled={dateHandler.isPast(
        `${day.date}T23:59:59Z`,
        `${today}T00:00:00Z`,
      )}
      style={styles.wrapper}>
      <View style={styles.content}>
        <Typography
          color={isToday ? 'pink' : 'default'}
          type={isToday ? 'tagLabel' : 'caption'}>
          {isToday ? 'Today' : dateHandler.format(`${day.date}T00:00:00`, 'DD')}
        </Typography>

        <View style={styles.events}>
          {cutEvents.map(event => (
            <TouchableOpacity
              key={event.id}
              onPress={() =>
                cutEvents.length > 1
                  ? onOpenFullSchedule()
                  : onPressOnEvent(event.id)
              }
              activeOpacity={0.6}
              style={[
                styles.event,
                {
                  backgroundColor:
                    EVENT_COLORS[
                      !isMyEvent(event) && !event.isReacted
                        ? 'NOT_ACCEPTED'
                        : event.type
                    ],
                },
              ]}>
              {family?.id === event.hostFamily && (
                <EditIcon height={12} width={12} color={palette.text.white} />
              )}
            </TouchableOpacity>
          ))}

          {events.length > 3 && (
            <IconButton
              padding={0}
              style={styles.dots}
              onPress={onOpenFullSchedule}>
              <DotsIcon />
            </IconButton>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
