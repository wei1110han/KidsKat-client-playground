import { EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import { TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import { getStyles } from './styles';

import { Typography } from '@/components/base';
import { useMemo } from 'react';

import { format } from 'date-fns';

interface Props {
  event: Event.Item;
  pressable?: boolean;
  onPress?: TouchableOpacityProps['onPress'];
  isNew?: boolean;
}

export const EventCard = ({
  event,
  onPress = () => {},
  pressable,
  isNew,
}: Props) => {
  const { styles, color } = getStyles(event.type);
  const Icon = EVENT_ICONS[event.type];
  const title = EVENT_TITLES[event.type];

  const timeRange = useMemo(() => {
    const startTime = format(new Date(event.startTimestamp), 'hh:mm bbb');
    const endTime = format(new Date(event.endTimestamp), 'hh:mm bbb');

    return `${startTime} - ${endTime}`;
  }, []);

  const date = useMemo(() => {
    const startDate = format(new Date(event.startTimestamp), 'EEE dd/MM');
    const endDate = format(new Date(event.endTimestamp), 'EEE dd/MM');

    if (endDate === startDate) {
      return startDate;
    }

    return `${startDate} - ${endDate}`;
  }, []);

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
        <Icon color={color} />
        <View style={styles.titles}>
          <Typography style={styles.title} type="smallTitle">
            {title}
          </Typography>
          <Typography color="hints" type="caption">
            from
          </Typography>
          <Typography style={styles.title} type="headlineMedium">
            {event.creator.name}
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
