import { DISABLED_EVENT_ICONS, EVENT_ICONS, Event } from '@/bus/event';
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { getStyles } from './styles';
import NewIcon from '@/assets/icons/new.svg';
import MoreIcon from '@/assets/icons/more.svg';
import { Typography, Avatar } from '@/components/base';
import { useMemo } from 'react';
import { isToday } from 'date-fns';
import { getTimeRange } from '@/helpers';
import { dateHandler } from '@/lib';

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
  const Icon = (!viewed || isNew ? DISABLED_EVENT_ICONS : EVENT_ICONS)[
    event.type
  ];

  const timeRange = useMemo(
    () =>
      getTimeRange(event.startDate, event.endDate, true).split('-')[0].trim(),
    [event],
  );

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

  const isTodayEvent = useMemo(() => {
    const date = new Date(event.startDate);
    return isToday(date);
  }, [event.startDate]);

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
              {isTodayEvent ? (
                <View style={styles.dateWrapper}>
                  <Typography color="secondary" type="today">
                    Today
                  </Typography>
                  <Typography color="secondary" type="footnoteMedium">
                    {timeRange}
                  </Typography>
                </View>
              ) : (
                <Typography type="footnoteMedium" color="tertiary">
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
      {isNew && <NewIcon style={styles.icon} />}
      {isMultipleEvents && !isExpanded && (
        <TouchableOpacity onPress={onMorePress}>
          <MoreIcon style={styles.icon} />
        </TouchableOpacity>
      )}
    </>
  );
};
