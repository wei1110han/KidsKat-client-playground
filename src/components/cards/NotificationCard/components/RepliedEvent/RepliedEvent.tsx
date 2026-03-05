import { View } from 'react-native';
import { Layout } from '../Layout';
import { Notification } from '@/bus/notification';
import { Typography } from '@/components/base';
import CloseIcon from '@/assets/icons/close.svg';
import ReplyIcon from '@/assets/icons/undo.svg';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { getStyles } from './styles';
import { useMemo } from 'react';
import { EventDate } from '../components';
import { displayJoinedName } from '../helpers';
import { EventStatuses } from '@/types';
import { formatDateMonth } from '@/helpers';

interface Props {
  notification: Notification.Item;
  onRemove: () => void;
  onPress: () => void;
}

export const RepliedEvent = ({ notification, onRemove, onPress }: Props) => {
  const { createdAt, updatedAt, event, senderFamily } = notification || {};

  const styles = getStyles(event?.status !== EventStatuses.CANCELED);

  const name = useMemo(() => {
    const guestKids = event?.guestKids;
    if (!guestKids || guestKids?.length === 0) return '';

    const filteredGuestKids = guestKids?.filter(
      ({ familyId }) => familyId === senderFamily?.id,
    );

    return displayJoinedName(filteredGuestKids);
  }, [event?.guestKids, senderFamily?.id]);

  return (
    <Layout onPress={onPress}>
      <View style={styles.wrapper}>
        <ReplyIcon color={styles.icon.color} />

        <View style={styles.subTitle}>
          <Typography type="smallCaption" color="tertiary">
            {'replied from '}
          </Typography>
          {name ? (
            <Typography
              numberOfLines={1}
              selectable={false}
              type="footnoteMedium"
              style={styles.name}>
              {name}
            </Typography>
          ) : null}
        </View>

        <IconButton style={styles.close} onPress={onRemove}>
          <CloseIcon height={16} width={16} color={palette.text.hints} />
        </IconButton>
      </View>

      <View style={styles.date}>
        <EventDate startDate={event?.startDate} endDate={event?.endDate} />
        <Typography type="smallCaption" color="darkDisabled">
          {formatDateMonth(updatedAt || createdAt)}
        </Typography>
      </View>
    </Layout>
  );
};
