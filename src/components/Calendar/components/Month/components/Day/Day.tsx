import { EVENT_COLORS, Event } from '@/bus/event';
import { Typography } from '@/components/base';
import { TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { getStyles } from './styles';
import { format } from 'date-fns';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import EditIcon from '@/assets/icons/edit.svg';

import DotsIcon from '@/assets/icons/dots.svg';
import { IconButton } from '@/components/buttons';
import { useMemo, useState } from 'react';
import palette from '@/themes/palettes/light.palette';

interface Props {
  date: string;
  events: Event.Item[];
  isOutFromMonth?: boolean;
  weeksCount: number;
  subtrahend: number;
}

const checkIsActive = (date: string) =>
  new Date().toISOString().split('T')[0] === date;

export const Day = ({
  date,
  events,
  isOutFromMonth = false,
  weeksCount,
  subtrahend,
}: Props) => {
  const { height } = useWindowDimensions();
  const { bottom, top } = useSafeAreaInsets();

  const [isFull, setIsFull] = useState(false);

  const isActive = checkIsActive(date);
  const styles = getStyles({
    isActive,
    isOutFromMonth,
    weeksCount,
    height,
    offset: bottom + top,
    subtrahend,
  });

  const cutEvents = useMemo(
    () => (isFull ? events : events.slice(0, 3)),
    [events, isFull],
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.content}>
        <Typography type="caption">{format(new Date(date), 'dd')}</Typography>

        <View style={styles.events}>
          {cutEvents.map(event => (
            <TouchableOpacity
              activeOpacity={0.6}
              style={[
                styles.event,
                { backgroundColor: EVENT_COLORS[event.type] },
              ]}>
              <EditIcon height={12} width={12} color={palette.text.white} />
            </TouchableOpacity>
          ))}

          {events.length > 3 && !isFull && (
            <IconButton
              padding={1}
              style={styles.dots}
              onPress={() => setIsFull(true)}>
              <DotsIcon />
            </IconButton>
          )}
        </View>
      </View>
    </View>
  );
};
