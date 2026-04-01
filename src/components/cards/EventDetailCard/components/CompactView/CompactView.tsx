import { Event, EVENT_DESCRIPTIONS } from '@/bus/event';
import { Typography, ShortChildCard, NoteField } from '@/components';
import { View } from 'react-native';
import { EventDetailCardVariants, LOCATION_LENGTH } from '../../constants';
import { DateView } from '../DateView';
import { styles } from './styles';
import { useEventDetails } from '../../useEventDetails';
import { HostFamily } from '../../types';

interface Props {
  event: Event.Detail;
  isMine: boolean;
  onExpandHosts?: () => void;
  onOpenLocationModal?: () => void;
  hostFamily: HostFamily;
}

export const CompactView = ({
  event,
  isMine,
  onExpandHosts,
  onOpenLocationModal,
  hostFamily,
}: Props) => {
  const { textColor, textType, inviteIcon, hostName, location, hostKids } =
    useEventDetails({
      event,
      isMine,
      variant: EventDetailCardVariants.Compact,
      hostFamily,
    });

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <View style={styles.iconWrapper}>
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
        </View>

        <View style={styles.fullStretch}>
          <View style={[styles.nameTitle, styles.shrink]}>
            <Typography
              onPress={onExpandHosts}
              numberOfLines={1}
              style={styles.shrink}
              type="footnoteBold">
              {hostName}
              {hostKids?.length > 1 && '...'}
            </Typography>
            <Typography type="hintMedium" color="secondary">
              {' '}
              {EVENT_DESCRIPTIONS[event.type]}
            </Typography>
          </View>

          {location && (
            <Typography
              style={styles.shrink}
              onPress={onOpenLocationModal}
              disabled={event?.location?.length <= LOCATION_LENGTH}
              type="hintMedium"
              color="secondary"
              numberOfLines={1}>
              {location}
            </Typography>
          )}

          <DateView
            showOnlyMonths={event.type === 'CAMP'}
            startDate={event.startDate}
            endDate={event.endDate}
            type={textType}
            color={textColor}
          />
        </View>
      </View>

      {event?.note && <NoteField note={event.note} style={styles.note} />}
    </View>
  );
};
