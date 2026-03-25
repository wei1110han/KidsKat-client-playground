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
    <View style={styles.container}>
      <View style={styles.infoRow}>
        <View style={styles.iconWrapper}>
          {event.type === 'INVITE' ? (
            <View style={styles.heading}>
              {cloneElement(inviteIcon as ReactElement, {
                width: 36,
                height: 36,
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
        <View style={styles.titleWrapper}>
          <Typography type="subTitle" style={styles.shrink}>
            {title}
          </Typography>
        </View>
      </View>

      <View style={styles.rowsWrapper}>
        <View style={styles.field}>
          <View style={styles.fieldIcon}>
            <InfoIcon name="date" />
          </View>
          <DateView
            showOnlyMonths={event.type === 'CAMP'}
            showRelativeLabels={false}
            startDate={event.startDate}
            endDate={event.endDate}
            type={textType}
            color={textColor}
            numberOfLines={2}
          />
        </View>

        {location && (
          <View style={styles.field}>
            <View style={styles.fieldIcon}>
              <InfoIcon name="location" />
            </View>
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

        <View style={styles.field}>
          <View style={styles.fieldIcon}>
            <InfoIcon name="phone" />
          </View>
          <Typography type={textType} color={textColor} style={styles.shrink}>
            {phoneInfo}
          </Typography>
        </View>

        {event?.note && <NoteField note={event?.note} type={textType} />}
      </View>
    </View>
  );
};
