import { Event } from '@/bus/event';
import {
  EVENT_COLORS,
  EVENT_ICONS,
  EVENT_TITLES,
  INVITE_EVENT_ICONS,
} from '@/bus/event/constants';
import { CardBadge, Typography } from '@/components/base';
import { getTimeRange } from '@/helpers';
import moment from 'moment-timezone';
import { useMemo } from 'react';
import { Text, View } from 'react-native';
import { styles } from './styles';
import { useEventDate } from '@/hooks';

interface Props {
  event: Event.Detail;
  onExpandHosts: () => void;
  isMine: boolean;
  onOpenLocationModal: () => void;
}

export const EventDetailCard = ({
  event,
  onExpandHosts,
  onOpenLocationModal,
  isMine,
}: Props) => {
  const inviteIcon = INVITE_EVENT_ICONS[event?.eventIcon ?? 1];

  const eventIcon = EVENT_ICONS[event.type];
  const icon = event.type === 'INVITE' ? inviteIcon : eventIcon;

  const { date } = useEventDate({ event });

  const isDifferentDays = useMemo(() => {
    const startDate = moment(event.startDate).format('YYYY-MM-DD');
    const endDate = moment(event.endDate).format('YYYY-MM-DD');

    return startDate !== endDate;
  }, [event]);

  const range = useMemo(
    () => getTimeRange(event.startDate, event.endDate, isDifferentDays),
    [isDifferentDays],
  );

  const name = useMemo(() => {
    return (
      <>
        {event.hostKids?.[0]?.name}
        {event.hostKids?.length > 1 && <Text onPress={onExpandHosts}>...</Text>}
      </>
    );
  }, [event.hostKids]);

  const location = useMemo(() => {
    const text = event.location.slice(0, 20);

    return (
      <Typography type="footnoteMedium" color="tertiary" numberOfLines={1}>
        {text}
        {event.location.length > 20 && (
          <Text onPress={onOpenLocationModal}>...</Text>
        )}
      </Typography>
    );
  }, [event]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.leftSection}>
        <View style={styles.eventType}>
          {icon}
          <Typography
            type="hint"
            style={[
              { color: EVENT_COLORS[event.type] },
              event.type === 'HEADING_TO' && { marginBottom: 4 },
            ]}>
            {EVENT_TITLES[event.type]}
          </Typography>
        </View>
        <Typography numberOfLines={1} type="smallTitle" color="secondary">
          {name}
        </Typography>
      </View>
      <View style={styles.rightSection}>
        <Typography type="footnoteMedium" color="secondary">
          {range}
        </Typography>
        {!isDifferentDays && (
          <Typography type="footnoteMedium" color="tertiary">
            {date}
          </Typography>
        )}
        {location}
      </View>

      {isMine && (
        <View style={styles.label}>
          <CardBadge text="mine" />
        </View>
      )}
    </View>
  );
};
