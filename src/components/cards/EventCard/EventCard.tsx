import { EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import {
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';
import { getStyles } from './styles';

import { Typography } from '@/components/base';
import { useMemo } from 'react';

import { format } from 'date-fns';

interface Props {
  event: Event.Item;
  pressable?: boolean;
  onPress?: TouchableOpacityProps['onPress'];
  isNew?: boolean;

  onExpandHosts?: () => void;
}

export const EventCard = ({
  event,
  onPress = () => {},
  pressable,
  isNew,
  onExpandHosts = () => {},
}: Props) => {
  const { styles } = getStyles(event.type);
  const Icon = EVENT_ICONS[event.type];
  const title = EVENT_TITLES[event.type];

  const timeRange = useMemo(() => {
    if (!event.endDate || !event.startDate) return '';

    const startTime = format(new Date(event.startDate), 'hh:mm bbb');
    const endTime = format(new Date(event.endDate), 'hh:mm bbb');

    return `${startTime} - ${endTime}`;
  }, [event]);

  const date = useMemo(() => {
    if (!event.endDate || !event.startDate) return '';

    const startDate = format(new Date(event.startDate), 'EEE dd/MM');
    const endDate = format(new Date(event.endDate), 'EEE dd/MM');

    if (endDate === startDate) {
      return startDate;
    }

    return `${startDate} - ${endDate}`;
  }, [event]);

  const name = useMemo(() => {
    return (
      <>
        {event.hostKids?.[0].name}
        {event.hostKids?.length > 1 && (
          <Text onPress={onExpandHosts}>....</Text>
        )}
      </>
    );
  }, [event.hostKids]);

  return (
    <TouchableOpacity
      style={styles.wrapper}
      disabled={!pressable}
      onPress={onPress}>
      {isNew && (
        <View style={styles.tag}>
          <Typography type="smallerCaption" color="white">
            New
          </Typography>
        </View>
      )}
      <View style={styles.header}>
        {Icon}
        <View style={styles.titles}>
          <Typography style={styles.title} type="smallTitle">
            {title}
          </Typography>
          <Typography color="hints" type="caption">
            from
          </Typography>
          <Typography style={styles.title} type="headlineMedium">
            {name}
          </Typography>
        </View>
      </View>
      <Typography color="secondary" type="subHeadlineSemiBold">
        {timeRange}
      </Typography>

      <View style={styles.footer}>
        <Typography type="footnoteMedium" color="tertiary">
          {event.location}
        </Typography>

        <Typography type="footnoteMedium" color="tertiary">
          {date}
        </Typography>
      </View>
    </TouchableOpacity>
  );
};
