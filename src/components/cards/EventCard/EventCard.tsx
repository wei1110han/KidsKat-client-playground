import { DISABLED_EVENT_ICONS, EVENT_ICONS, Event } from '@/bus/event';
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { getStyles } from './styles';
import { Typography, Avatar } from '@/components/base';
import { useMemo } from 'react';
import { dateHandler } from '@/lib';
import { CardBadge } from '../CardBadge';
import {
  DISABLED_INVITE_EVENT_ICONS,
  inviteIconKeyMap,
  INVITE_EVENT_ICONS,
} from '@/bus/event/constants';
import moment from 'moment';

interface Props {
  event: Event.Item;
  pressable?: boolean;
  onPress?: TouchableOpacityProps['onPress'];
  isNew?: boolean;
  onExpandHosts?: () => void;
  viewed?: boolean;
  onMorePress?: () => void;
  isExpanded?: boolean;
  isMultipleEvents?: boolean;
}

export const EventCard = ({
  event,
  onPress = () => {},
  pressable,
  isNew,
  onExpandHosts = () => {},
  onMorePress = () => {},
  isExpanded = true,
  viewed = true,
  isMultipleEvents = true,
}: Props) => {
  const { styles } = getStyles({
    type: event.type,
    isNotReacted: !viewed || !!isNew,
  });

  const InviteIcon = (
    !viewed || isNew ? DISABLED_INVITE_EVENT_ICONS : INVITE_EVENT_ICONS
  )[inviteIconKeyMap[event?.eventIcon ?? 1]];

  const eventIcon = (!viewed || isNew ? DISABLED_EVENT_ICONS : EVENT_ICONS)[
    event.type
  ];
  const Icon = event.type === 'INVITE' ? InviteIcon : eventIcon;

  const isToday = (dateString: string): boolean => {
    const startDate = moment(dateString);
    return startDate.isSame(moment(), 'day');
  };

  const startTime = useMemo(() => {
    if (!event.startDate) return '';

    const startDate = moment(event.startDate);

    const formattedStartTime = startDate.format('h:mm a');

    return formattedStartTime;
  }, [event]);

  const date = useMemo(() => {
    if (!event.endDate || !event.startDate) return '';

    const getDate = (date: string) =>
      `${`${date.split('T')[0]}T00:00:00`.split('T')[0]}T00:00:00`;

    const startDate = dateHandler.format(
      new Date(event.startDate),
      'ddd MM/DD',
    );
    const endDate = dateHandler.format(new Date(event.endDate), 'ddd MM/DD');

    if (getDate(endDate) === getDate(startDate)) {
      return startDate;
    }

    return `${startDate} - ${endDate}`;
  }, [event]);

  const name = useMemo(() => {
    return (
      <>
        {event.hostKids?.[0]?.name}
        {event.hostKids?.length > 1 && <Text onPress={onExpandHosts}>...</Text>}
      </>
    );
  }, [event.hostKids]);

  return (
    <>
      <TouchableOpacity
        style={styles.wrapper}
        disabled={!pressable}
        onPress={onPress}>
        <View style={styles.section}>
          <View style={styles.avatarContainer}>
            <Avatar
              type={event.hostKids?.[0]?.type}
              size={50}
              variation={event.hostKids?.[0]?.avatar}
              disabled={!!event.isNotReacted}
            />
            <Typography style={styles.title} numberOfLines={1}>
              {name}
            </Typography>
          </View>
        </View>
        <View style={styles.section}>
          <View style={styles.dataContainer}>
            <View style={styles.iconWrapper}>
              {Icon}
              {isToday(event?.startDate) ? (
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
      </TouchableOpacity>
      {isNew && (
        <View style={styles.icon}>
          <CardBadge text="new" />
        </View>
      )}
      {isMultipleEvents && !isExpanded && (
        <TouchableOpacity style={styles.icon} onPress={onMorePress}>
          <CardBadge isMore text="more" />
        </TouchableOpacity>
      )}
    </>
  );
};
