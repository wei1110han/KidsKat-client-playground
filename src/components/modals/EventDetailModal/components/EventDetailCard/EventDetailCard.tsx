import { Event } from '@/bus/event';
import { EVENT_DESCRIPTIONS, INVITE_EVENT_ICONS } from '@/bus/event';
import { Typography, ShortChildCard } from '@/components';
import { useMemo } from 'react';
import { View } from 'react-native';

import { DateView } from './components';
import { getStyles } from './styles';
import { NoteField } from '../NoteField';
import { LOCATION_LENGTH } from './constants';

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
  const styles = getStyles({ isMine });

  const inviteIcon = INVITE_EVENT_ICONS[event?.eventIcon ?? 1];

  const hostKids = useMemo(
    () => [...(event?.hostKids ?? [])].sort((prev, curr) => prev.id - curr.id),
    [event?.hostKids],
  );

  const location =
    event?.location?.slice(0, LOCATION_LENGTH) +
      (event?.location?.length > LOCATION_LENGTH ? '...' : '') || '';

  return (
    <View style={styles.wrapper}>
      <View style={styles.centeredRow32}>
        {event.type === 'INVITE' ? (
          inviteIcon
        ) : (
          <ShortChildCard
            isActive={true}
            child={hostKids?.[0]}
            nameShown={false}
            size={56}
          />
        )}

        <View style={styles.fullStretch}>
          <Typography type="hintMedium" color="secondary">
            <Typography
              onPress={onExpandHosts}
              numberOfLines={1}
              type="footnoteBold">
              {hostKids?.[0]?.name}
              {hostKids?.length > 1 && '...'}
            </Typography>{' '}
            {EVENT_DESCRIPTIONS[event.type]}
          </Typography>

          <Typography
            onPress={onOpenLocationModal}
            disabled={event?.location?.length <= LOCATION_LENGTH}
            type="hintMedium"
            color="secondary"
            numberOfLines={1}>
            {location}
          </Typography>

          <DateView
            showOnlyMonths={event.type === 'CAMP'}
            startDate={event.startDate}
            endDate={event.endDate}
          />
        </View>
      </View>

      <NoteField note={event?.note || ''} />

      {isMine && (
        <View style={styles.label}>
          <Typography type="smallerMediumCaption" color="white">
            Mine
          </Typography>
        </View>
      )}
    </View>
  );
};
