import { EVENT_COLORS, Event } from '@/bus/event';
import { Typography } from '@/components/base';
import { TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EditIcon from '@/assets/icons/edit.svg';

import DotsIcon from '@/assets/icons/dots.svg';
import palette from '@/themes/palettes/light.palette';
import { Day as DayInterface } from '@/helpers';

import { OPACITY } from '@/constants';
import { useData } from './useData';
import { MAX_EVENTS_TO_DISPLAY } from './constants';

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
  const { height } = useWindowDimensions();
  const { bottom, top } = useSafeAreaInsets();

  const {
    checkThatEventIsReplied,
    isActive,
    isMyEvent,
    isToday,
    isPast,
    cutEvents,
    handleDayPress,
    dateToDisplay,
  } = useData({ events, day, onOpenFullSchedule, onPressOnEvent });

  const styles = getStyles({
    isActive,
    isOutFromMonth: day.isOutFromMonth || false,
    weeksCount,
    height,
    offset: bottom + top,
    subtrahend,
  });

  return (
    <TouchableOpacity
      activeOpacity={OPACITY.ACTIVE}
      onPress={handleDayPress}
      disabled={!cutEvents.length && isPast}
      style={styles.wrapper}>
      <View style={styles.content}>
        <Typography
          style={styles.label}
          color={isToday ? 'pink' : 'default'}
          type={isToday ? 'tagLabel' : 'caption'}>
          {dateToDisplay}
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
              {isMyEvent(event) && (
                <EditIcon height={12} width={12} color={palette.text.white} />
              )}
            </View>
          ))}

          {events.length > MAX_EVENTS_TO_DISPLAY && (
            <View style={styles.dots}>
              <DotsIcon />
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
