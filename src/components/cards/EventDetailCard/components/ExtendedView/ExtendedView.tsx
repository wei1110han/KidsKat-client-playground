import { Event } from '@/bus/event';
import { Typography, NoteField, ShortChildCard } from '@/components';
import { styles } from './styles';
import { View } from 'react-native';
import { EventDetailCardVariants, LOCATION_LENGTH } from '../../constants';
import { DateView } from '../DateView';
import { cloneElement, FC, ReactElement } from 'react';
import { useEventDetails } from '../../useEventDetails';
import { getTitle } from './helpers';
import { InfoIcon } from './components';

interface Props {
  event: Event.Detail;
  isMine: boolean;
  onOpenLocationModal?: () => void;
}

export const ExtendedView: FC<Props> = ({
  event,
  isMine,
  onOpenLocationModal,
}) => {
  const {
    textColor,
    textType,
    inviteIcon,
    hostName,
    phoneInfo,
    location,
    hostKids,
  } = useEventDetails({
    event,
    isMine,
    variant: EventDetailCardVariants.Extended,
  });

  const title = getTitle(event.type, hostName);

  return (
    <View style={[styles.container, !event.note && styles.bottomGap]}>
      <View style={styles.infoRow}>
        <View style={styles.iconWrapper}>
          {event.type === 'INVITE' ? (
            <View style={styles.heading}>
              {cloneElement(inviteIcon as ReactElement, {
                width: 46,
                height: 46,
              })}
            </View>
          ) : (
            <View style={styles.heading}>
              <ShortChildCard
                isActive={true}
                child={hostKids?.[0]}
                nameShown={false}
                size={56}
              />
            </View>
          )}
        </View>
        <View>
          <Typography type="subTitle" style={[styles.shrink, styles.heading]}>
            {title}
          </Typography>
        </View>
      </View>

      <View style={styles.rowsWrapper}>
        <View style={styles.infoRow}>
          <InfoIcon name="date" />
          <DateView
            showOnlyMonths={event.type === 'CAMP'}
            startDate={event.startDate}
            endDate={event.endDate}
            type={textType}
            color={textColor}
          />
        </View>

        {location && (
          <View style={styles.infoRow}>
            <InfoIcon name="location" />
            <Typography
              onPress={onOpenLocationModal}
              disabled={event?.location?.length <= LOCATION_LENGTH}
              type={textType}
              color={textColor}
              numberOfLines={1}
              style={styles.shrink}>
              {location}
            </Typography>
          </View>
        )}

        <View style={styles.infoRow}>
          <InfoIcon name="phone" />
          <Typography type={textType} color={textColor} style={styles.shrink}>
            {phoneInfo}
          </Typography>
        </View>

        {event?.note && <NoteField note={event?.note} type={textType} />}
      </View>
    </View>
  );
};
