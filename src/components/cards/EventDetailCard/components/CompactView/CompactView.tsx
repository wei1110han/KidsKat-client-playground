import { Event, EVENT_DESCRIPTIONS } from '@/bus/event';
import { Typography, ShortChildCard, NoteField } from '@/components';
import { View } from 'react-native';
import { EventDetailCardVariants, LOCATION_LENGTH } from '../../constants';
import { DateView } from '../DateView';
import { styles } from './styles';
import { useEventDetails } from '../../useEventDetails';
import { cloneElement, ReactElement } from 'react';

interface Props {
  event: Event.Detail;
  isMine: boolean;
  onExpandHosts?: () => void;
  onOpenLocationModal?: () => void;
}

export const CompactView = ({
  event,
  isMine,
  onExpandHosts,
  onOpenLocationModal,
}: Props) => {
  const { textColor, textType, inviteIcon, hostName, location, hostKids } =
    useEventDetails({
      event,
      isMine,
      variant: EventDetailCardVariants.Compact,
    });

  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <View style={styles.iconWrapper}>
          {event.type === 'INVITE' ? (
            <View>
              {cloneElement(inviteIcon as ReactElement, {
                width: 36,
                height: 36,
              })}
            </View>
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
          <View style={styles.nameTitle}>
            <Typography
              onPress={onExpandHosts}
              numberOfLines={1}
              style={styles.name}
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

      {event?.note && <NoteField note={event.note} />}
    </View>
  );
};
