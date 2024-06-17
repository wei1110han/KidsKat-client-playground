import {
  DISABLED_EVENT_ICONS,
  EVENT_ICONS,
  EVENT_TITLES,
  Event,
} from '@/bus/event';
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { getStyles } from './styles';

import { Typography } from '@/components/base';
import { useMemo } from 'react';

import { getTimeRange } from '@/helpers';
import { dateHandler } from '@/lib';

interface Props {
  event: Event.Item;
  pressable?: boolean;
  onPress?: TouchableOpacityProps['onPress'];
  isNew?: boolean;

  onExpandHosts?: () => void;
  viewed?: boolean;
}

export const EventCard = ({
  event,
  onPress = () => {},
  pressable,
  isNew,
  onExpandHosts = () => {},
  viewed = true,
}: Props) => {
  const { styles } = getStyles({
    type: event.type,
    isNotReacted: !viewed || !!isNew,
  });
  const Icon = (!viewed || isNew ? DISABLED_EVENT_ICONS : EVENT_ICONS)[
    event.type
  ];
  const title = EVENT_TITLES[event.type];

  const timeRange = useMemo(
    () => getTimeRange(event.startDate, event.endDate, false),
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

  return (
    <TouchableOpacity
      style={styles.wrapper}
      disabled={!pressable}
      onPress={onPress}>
      <View style={styles.section}>
        <View style={styles.eventType}>
          {Icon}
          <Typography style={[styles.title, styles.eventTypeTitle]}>
            {title}
          </Typography>
        </View>
        <Typography style={styles.title} numberOfLines={1} type="smallTitle">
          {name}
        </Typography>
      </View>
      <View style={styles.section}>
        <Typography color="secondary" type="footnoteMedium">
          {timeRange}
        </Typography>
        <Typography type="footnoteMedium" color="tertiary">
          {date}
        </Typography>
        <Typography type="footnoteMedium" color="tertiary" numberOfLines={2}>
          {event.location}
        </Typography>
      </View>
    </TouchableOpacity>
  );
};
