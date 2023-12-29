import { DISABLED_EVENT_ICONS, EVENT_ICONS, Event } from '@/bus/event';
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

import { getTimeRange } from '@/helpers';

interface Props {
  event: Event.Item;
  pressable?: boolean;
  onPress?: TouchableOpacityProps['onPress'];
  wrapperStyle?: TouchableOpacityProps['style'];
  isNotReacted?: boolean;
}

export const PlateEventCard = ({
  event,
  onPress = () => {},
  pressable,
  wrapperStyle,
  isNotReacted = false,
}: Props) => {
  const { styles } = getStyles({ type: event.type, isNotReacted });
  const icon = (isNotReacted ? DISABLED_EVENT_ICONS : EVENT_ICONS)[event.type];

  const timeRange = useMemo(
    () => getTimeRange(event.startDate, event.endDate, true),
    [event],
  );

  const oldTimeRange = useMemo(
    () =>
      event.oldStartDate &&
      event.oldEndDate &&
      getTimeRange(event.oldStartDate, event.oldEndDate, true),
    [event],
  );

  const name = useMemo(() => {
    return (
      <>
        {event.hostKids?.[0].name}
        {event.hostKids?.length > 1 && <Text>...</Text>}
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
          <Typography
            style={styles.childName}
            numberOfLines={1}
            type="headlineMedium"
            color="secondary">
            {name}
          </Typography>
          <Avatar
            style={styles.avatar}
            type={event.hostKids?.[0].type}
            size={36}
            variation={event.hostKids?.[0].avatar}
            disabled={isNotReacted}
          />
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};
