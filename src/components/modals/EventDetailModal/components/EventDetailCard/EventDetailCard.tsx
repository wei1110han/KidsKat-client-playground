import { Event } from '@/bus/event';
import {
  EVENT_COLORS,
  EVENT_ICONS,
  EVENT_TITLES,
  INVITE_EVENT_ICONS,
} from '@/bus/event/constants';
import { CardBadge, Typography } from '@/components/base';
import { useMemo } from 'react';
import { View } from 'react-native';
import { styles } from './styles';

import { DateView } from './components';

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

  const name = useMemo(() => {
    const hostKids = [...(event?.hostKids ?? [])].sort(
      (prev, curr) => prev.id - curr.id,
    );

    return (
      <Typography
        onPress={onExpandHosts}
        numberOfLines={1}
        type="smallTitle"
        color="secondary">
        {hostKids?.[0]?.name}
        {hostKids?.length > 1 && '...'}
      </Typography>
    );
  }, [event.hostKids]);

  const location = useMemo(() => {
    const text = event?.location?.slice(0, 20) || '';

    return (
      <Typography
        onPress={onOpenLocationModal}
        disabled={event?.location?.length < 21}
        type="footnoteMedium"
        color="tertiary"
        numberOfLines={1}>
        {text}
        {event?.location?.length > 20 && '...'}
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
        {name}
      </View>
      <View style={styles.rightSection}>
        <DateView startDate={event.startDate} endDate={event.endDate} />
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
