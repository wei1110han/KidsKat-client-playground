import { View } from 'react-native';
import { Layout } from '../Layout';
import { Notification } from '@/bus/notification';
import { Typography } from '@/components/base';
import CloseIcon from '@/assets/icons/close.svg';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { commonStyles as styles } from '../commonStyles';
import { EventDate, NotificationIcon } from '../components';
import { displayJoinedName } from '../helpers';
import { formatDateMonth } from '@/helpers';

interface Props {
  notification: Notification.Item;
  onRemove: () => void;

  onPress: () => void;
}

export const CanceledEvent = ({
  notification = {} as Notification.Item,
  onRemove,
  onPress,
}: Props) => {
  const { createdAt, updatedAt, event } = notification;
  const joinedNames = displayJoinedName(event?.hostKids);

  return (
    <Layout onPress={onPress}>
      <View style={styles.wrapper}>
        <NotificationIcon type={event?.type} status={event?.status} />

        <View style={styles.subTitle}>
          <Typography type="smallCaption" color="tertiary">
            {'canceled by '}
          </Typography>
          {joinedNames ? (
            <Typography
              numberOfLines={1}
              selectable={false}
              type="footnoteMedium"
              style={styles.name}>
              {joinedNames}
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
      {!!event?.cancelNote && (
        <Typography type="bodySmall">{event?.cancelNote}</Typography>
      )}
    </Layout>
  );
};
