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
import EditIcon from '@/assets/icons/edit.svg';

import { Avatar, Typography } from '@/components/base';

import { getTimeRange } from '@/helpers';
import palette from '@/themes/palettes/light.palette';

interface Props {
  event: Event.Item;
  pressable?: boolean;
  onPress?: TouchableOpacityProps['onPress'];
  wrapperStyle?: TouchableOpacityProps['style'];
  viewed?: boolean;

  isMine?: boolean;
}

export const PlateEventCard = ({
  event,
  onPress = () => {},
  pressable,
  wrapperStyle,
  viewed = true,
  isMine,
}: Props) => {
  const { styles } = getStyles({ isNotReacted: !!event.isNotReacted });
  const icon = (event.isNotReacted ? DISABLED_EVENT_ICONS : EVENT_ICONS)[
    event.type
  ];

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
        {event.hostKids?.[0]?.name}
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
      <View style={styles.header}>{icon}</View>
      {/* <View style={styles.reschedule}>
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
      </View> */}
      <View style={styles.footer}>
        <Typography
          style={styles.time}
          color="tertiary"
          type="subHeadlineSemiBold">
          {timeRange}
        </Typography>

        <Typography
          style={styles.childName}
          numberOfLines={1}
          type="plateEventCardName"
          color="secondary">
          {name}
        </Typography>
      </View>
    </TouchableOpacity>
  );
};
