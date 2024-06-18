import { DISABLED_EVENT_ICONS, EVENT_ICONS, Event } from '@/bus/event';
import { useMemo } from 'react';
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { getStyles } from './styles';
import { Typography } from '@/components/base';
import { getTimeRange } from '@/helpers';
import { CardBadge } from '../CardBadge';
import { inviteIconKeyMap } from '@/bus/event/constants';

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

  const iconKey =
    event.type === 'INVITE'
      ? inviteIconKeyMap[event?.eventIcon ?? 1]
      : event.type;

  const icon = (event.isNotReacted ? DISABLED_EVENT_ICONS : EVENT_ICONS)[
    iconKey
  ];

  const timeRange = useMemo(
    () => getTimeRange(event.startDate, event.endDate, false),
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
          type="headlineLight"
          color="secondary">
          {name}
        </Typography>
      </View>
      {isMine && (
        <View style={styles.mine}>
          <CardBadge text="mine" />
        </View>
      )}
    </TouchableOpacity>
  );
};
