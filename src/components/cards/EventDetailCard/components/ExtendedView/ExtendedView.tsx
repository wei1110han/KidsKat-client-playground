import { Event } from '@/bus/event';
import { Typography, NoteField, ShortChildCard } from '@/components';
import { styles } from './styles';
import { View } from 'react-native';
import { EventDetailCardVariants } from '../../constants';
import { DateView } from '../DateView';
import { FC } from 'react';
import { useEventDetails } from '../../useEventDetails';
import { getTitle } from './helpers';
import { InfoIcon } from './components';
import { HostFamily } from '../../types';

interface Props {
  event: Event.Detail;
  isMine: boolean;
  hostFamily: HostFamily;
}

export const ExtendedView: FC<Props> = ({ event, isMine, hostFamily }) => {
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
    hostFamily,
  });

  const title = getTitle(event.type, hostName);

  return (
    <View style={styles.container}>
      <View style={styles.infoRow}>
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
        <Typography type="subTitle" style={styles.shrink}>
          {title}
        </Typography>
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
            <Typography type={textType} color={textColor} style={styles.shrink}>
              {location}
            </Typography>
          </View>
        )}

        {phoneInfo && (
          <View style={styles.field}>
            <View style={styles.fieldIcon}>
              <InfoIcon name="phone" />
            </View>
            <Typography
              selectable
              type={textType}
              color={textColor}
              style={styles.shrink}>
              {phoneInfo}
            </Typography>
          </View>
        )}

        {event?.note && <NoteField note={event?.note} type={textType} />}
      </View>
    </View>
  );
};
