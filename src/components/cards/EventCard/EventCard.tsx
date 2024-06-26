import { DISABLED_EVENT_ICONS, EVENT_ICONS, Event } from '@/bus/event';
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { getStyles } from './styles';
import { Typography, Avatar, CardBadge } from '@/components/base';
import { useMemo } from 'react';
import { dateHandler } from '@/lib';
import {
  DISABLED_INVITE_EVENT_ICONS,
  INVITE_EVENT_ICONS,
} from '@/bus/event/constants';
import moment from 'moment';
import { useEventDate } from '@/hooks';

interface Props {
  event: Event.Item;
  pressable?: boolean;
  onPress?: TouchableOpacityProps['onPress'];
  onExpandHosts?: () => void;
  viewed?: boolean;
  staticDate?: string;
}

export const EventCard = ({
  event,
  onPress = () => {},
  pressable,
  onExpandHosts = () => {},
  viewed = true,
  staticDate,
}: Props) => {
  const { styles } = getStyles({
    type: event.type,
    isNotReacted: !viewed || !event.isReacted,
  });

  const inviteIcon = INVITE_EVENT_ICONS[event?.eventIcon ?? 1];

  const eventIcon = EVENT_ICONS[event.type];
  const icon = event.type === 'INVITE' ? inviteIcon : eventIcon;

  const { date, isToday, startTime } = useEventDate({ event });

  const name = useMemo(() => {
    return (
      <>
        {event.hostKids?.[0]?.name}
        {event.hostKids?.length > 1 && <Text onPress={onExpandHosts}>...</Text>}
      </>
    );
  }, [event.hostKids]);

  return (
    <TouchableOpacity
      activeOpacity={0.6}
      style={styles.wrapper}
      disabled={!pressable}
      onPress={onPress}>
      <View style={styles.section}>
        <View style={styles.avatarContainer}>
          <Avatar
            type={event.hostKids?.[0]?.type}
            size={56}
            variation={event.hostKids?.[0]?.avatar}
          />
          <Typography
            type="footnoteMedium"
            color="secondary"
            style={styles.title}
            numberOfLines={1}>
            {name}
          </Typography>
        </View>
      </View>
      <View style={[styles.section, { flex: 0.6 }]}>
        <View style={styles.dataContainer}>
          <View style={styles.iconWrapper}>
            {icon}
            {staticDate ? (
              <Typography color="secondary" type="footnoteMedium">
                {staticDate}
              </Typography>
            ) : isToday(event?.startDate) ? (
              <View style={styles.dateWrapper}>
                <Typography color="secondary" type="boldText">
                  Today
                </Typography>
                <Typography color="secondary" type="footnoteMedium">
                  {startTime}
                </Typography>
              </View>
            ) : (
              <Typography
                style={styles.date}
                type="footnoteMedium"
                color="tertiary">
                {date}
              </Typography>
            )}
          </View>
          <Typography
            style={styles.location}
            type="footnoteMedium"
            color="tertiary"
            numberOfLines={2}>
            {event.location}
          </Typography>
        </View>
      </View>
      {!event.viewed && (
        <View style={styles.icon}>
          <CardBadge text="new" />
        </View>
      )}
    </TouchableOpacity>
  );
};
