import { EVENT_ICONS, Event, InviteEventIcons } from '@/bus/event';
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { getStyles } from './styles';
import { Typography, Avatar, CardBadge } from '@/components/base';
import { useMemo } from 'react';
import { INVITE_EVENT_ICONS } from '@/bus/event/constants';
import { useEventDate } from '@/hooks';
import palette from '@/themes/palettes/light.palette';
import { OPACITY } from '@/constants';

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

  const inviteIcon =
    INVITE_EVENT_ICONS[event?.eventIcon || InviteEventIcons.Occasions];

  const eventIcon = EVENT_ICONS[event.type];
  const icon = event.type === 'INVITE' ? inviteIcon : eventIcon;

  const { date, isToday, startTime } = useEventDate({ event });

  const name = useMemo(() => {
    const hostKids = [...(event.hostKids ?? [])].sort(
      (prev, curr) => prev.id - curr.id,
    );

    return (
      <>
        {hostKids?.[0]?.name}
        {hostKids?.length > 1 && <Text onPress={onExpandHosts}>...</Text>}
      </>
    );
  }, [event.hostKids, onExpandHosts]);

  return (
    <TouchableOpacity
      activeOpacity={OPACITY.ACTIVE}
      style={[
        styles.wrapper,
        !!staticDate && { borderColor: palette.text.hints },
      ]}
      disabled={!pressable}
      onPress={onPress}>
      <View style={[styles.section]}>
        <View style={styles.avatarContainer}>
          <Avatar
            type={event.hostKids?.[0]?.type}
            height={56}
            width={56}
            variation={event.hostKids?.[0]?.avatar}
          />
          <Typography type="footnoteMedium" color="secondary" numberOfLines={1}>
            {name}
          </Typography>
        </View>
      </View>
      <View style={[styles.section, styles.dataContainer]}>
        <View
          style={[
            styles.iconWrapper,
            !!staticDate && { alignItems: 'flex-end' },
          ]}>
          {icon}
          {staticDate ? (
            <Typography color="secondary" type="footnoteMedium">
              {staticDate}
            </Typography>
          ) : (
            <View style={styles.dateWrapper}>
              <Typography color="secondary" type="boldText">
                {isToday(event?.startDate) ? 'Today' : ''}
              </Typography>
              <Typography
                numberOfLines={1}
                color="secondary"
                type="footnoteMedium">
                {isToday(event.startDate) ? `${startTime}...` : date}
              </Typography>
            </View>
          )}
        </View>
        <Typography
          style={styles.location}
          type="footnoteMedium"
          color="tertiary"
          numberOfLines={1}>
          {event.location}
        </Typography>
      </View>
      {!event.viewed && (
        <View style={styles.icon}>
          <CardBadge text="new" />
        </View>
      )}
    </TouchableOpacity>
  );
};
