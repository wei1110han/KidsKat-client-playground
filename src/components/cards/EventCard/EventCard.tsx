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
  isNotReacted?: boolean;
}

export const EventCard = ({
  event,
  onPress = () => {},
  pressable,
  isNew,
  onExpandHosts = () => {},
  isNotReacted = false,
}: Props) => {
  const { styles } = getStyles({
    type: event.type,
    isNotReacted: isNotReacted || !!isNew,
  });
  const Icon = (isNotReacted || isNew ? DISABLED_EVENT_ICONS : EVENT_ICONS)[
    event.type
  ];
  const title = EVENT_TITLES[event.type];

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
        {event.hostKids?.[0].name}
        {event.hostKids?.length > 1 && <Text onPress={onExpandHosts}>...</Text>}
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
          <Typography
            style={[styles.title, styles.childName]}
            numberOfLines={1}
            type="headlineMedium">
            {name}
          </Typography>
        </View>
      </View>
      {isNew ? (
        <View style={styles.footerForNew}>
          <Typography type="footnoteMedium" color="tertiary">
            {date}
          </Typography>
        </View>
      ) : (
        <>
          <View style={styles.timeRange}>
            <Typography color="secondary" type="subHeadlineSemiBold">
              {timeRange}
            </Typography>
            {!!oldTimeRange && (
              <View style={styles.reschedule}>
                <Typography
                  style={styles.rescheduleTitle}
                  type="smallCaption"
                  color="tertiary">
                  {oldTimeRange}
                </Typography>
                <View style={styles.dot} />
              </View>
            )}
          </View>

          <View style={styles.footer}>
            <Typography type="footnoteMedium" color="tertiary">
              {event.location}
            </Typography>

            <Typography type="footnoteMedium" color="tertiary">
              {date}
            </Typography>
          </View>
        </>
      )}
    </TouchableOpacity>
  );
};
