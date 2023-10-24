import { EVENT_ICONS, Event } from '@/bus/event';
import { useMemo } from 'react';
import {
  ImageBackground,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { getStyles } from './styles';

import Background from './assets/bg.png';

import { Avatar, Typography } from '@/components/base';

import { format } from 'date-fns';

interface Props {
  event: Event.Item;
  pressable?: boolean;
  onPress?: TouchableOpacityProps['onPress'];
  wrapperStyle?: TouchableOpacityProps['style'];
}

const getTimeRange = (startDate: string, endDate: string) => {
  const startTime = format(new Date(startDate), 'hh:mm bbb');
  const endTime = format(new Date(endDate), 'hh:mm bbb');

  return `${startTime} - ${endTime}`;
};

export const PlateEventCard = ({
  event,
  onPress = () => {},
  pressable,
  wrapperStyle,
}: Props) => {
  const { styles } = getStyles(event.type);
  const icon = EVENT_ICONS[event.type];

  const timeRange = useMemo(
    () => getTimeRange(event.startDate, event.endDate),
    [event],
  );

  const oldTimeRange = useMemo(
    () =>
      event.oldStartDate &&
      event.oldEndDate &&
      getTimeRange(event.oldStartDate, event.oldEndDate),
    [event],
  );

  const name = useMemo(() => {
    return (
      <>
        {event.hostKids?.[0].name}
        {event.hostKids?.length > 1 && <Text>....</Text>}
      </>
    );
  }, [event.hostKids]);

  return (
    <TouchableOpacity
      style={[styles.wrapper, wrapperStyle]}
      disabled={!pressable}
      activeOpacity={0.6}
      onPress={onPress}>
      <ImageBackground
        style={styles.icon}
        source={Background}
        resizeMode="cover">
        <View style={styles.header}>{icon}</View>
        <View style={styles.reschedule}>
          {!!oldTimeRange && (
            <>
              <View style={styles.dot} />
              <Typography
                style={styles.rescheduleTitle}
                type="smallCaption"
                color="tertiary">
                {oldTimeRange}
              </Typography>
            </>
          )}
        </View>
        <Typography
          style={styles.time}
          color="secondary"
          type="subHeadlineSemiBold">
          {timeRange}
        </Typography>

        <View style={styles.footer}>
          <Typography type="headlineMedium" color="secondary">
            {name}
          </Typography>
          <Avatar
            style={styles.avatar}
            type={event.hostKids?.[0].type}
            size={36}
            variation={event.hostKids?.[0].avatar}
          />
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};
