import { View } from 'react-native';
import { Layout } from '../Layout';
import { Notification } from '@/bus/notification';
import { Typography } from '@/components/base';
import CloseIcon from '@/assets/icons/close.svg';
import ReplyIcon from '@/assets/icons/reply.svg';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { EventDate, NotificationIcon } from '../components';
import { displayJoinedName } from '../helpers';
import { formatDateMonth } from '@/helpers';
import { commonStyles } from '../commonStyles';

interface Props {
  notification: Notification.Item;
  isGuestNote?: boolean;
  onPress: () => void;
  onRemove: () => void;
}

export const NoteUpdating = ({
  notification = {} as Notification.Item,
  isGuestNote = false,
  onPress,
  onRemove,
}: Props) => {
  const { createdAt, updatedAt, event, senderFamily } = notification;
  const nickname = senderFamily?.nickname ?? '';

  const name = !event
    ? ''
    : isGuestNote
    ? nickname
    : displayJoinedName(event?.hostKids);

  const note = event?.note && !isGuestNote ? event.note : null;

  return (
    <Layout onPress={onPress}>
      <View style={commonStyles.wrapper}>
        {isGuestNote ? (
          <ReplyIcon color={palette.text.default} />
        ) : (
          <NotificationIcon type={event?.type} status={event?.status} />
        )}

        <View style={commonStyles.subTitle}>
          <Typography type="smallCaption" color="tertiary">
            {isGuestNote ? 'Guest note from ' : 'Host note from '}
          </Typography>

          <Typography
            numberOfLines={1}
            type="footnoteMedium"
            style={commonStyles.name}>
            {name}
          </Typography>
        </View>

        <IconButton style={commonStyles.close} onPress={onRemove}>
          <CloseIcon height={16} width={16} color={palette.text.hints} />
        </IconButton>
      </View>

      <View style={commonStyles.date}>
        <EventDate startDate={event?.startDate} endDate={event?.endDate} />
        <Typography type="smallCaption" color="darkDisabled">
          {formatDateMonth(updatedAt || createdAt)}
        </Typography>
      </View>

      {note && (
        <Typography style={styles.note} type="bodySmall">
          {note}
        </Typography>
      )}
    </Layout>
  );
};
