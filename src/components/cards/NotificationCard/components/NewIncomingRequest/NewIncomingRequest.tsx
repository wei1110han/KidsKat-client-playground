import { View } from 'react-native';
import { Layout } from '../Layout';
import { Notification } from '@/bus/notification';
import { Typography } from '@/components/base';
import CloseIcon from '@/assets/icons/close.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import { SecondaryButton } from '@/components/buttons';
import { styles } from './styles';
import { useData } from './useData';
import { formatDateMonth } from '@/helpers';

interface Props {
  notification: Notification.Item;
  onRemove: () => void;
}

export const NewIncomingRequest = ({
  notification = {} as Notification.Item,
  onRemove,
}: Props) => {
  const { onAccept, onDecline } = useData({ notification });
  const { createdAt, updatedAt, senderFamily } = notification;
  const nickname = senderFamily?.nickname ?? '';

  return (
    <Layout>
      <View style={styles.wrapper}>
        <View style={styles.name}>
          <Typography
            numberOfLines={1}
            type="headline"
            style={styles.nickname}
            selectable={false}>
            {nickname}
          </Typography>
          <Typography type="smallCaption" color="tertiary">
            Want to be your friend
          </Typography>
        </View>

        <Typography type="smallCaption" color="tertiary">
          {formatDateMonth(updatedAt || createdAt)}
        </Typography>
      </View>

      {notification.friendship?.note && (
        <Typography type="bodySmall">
          {notification.friendship?.note}
        </Typography>
      )}

      <View style={styles.footer}>
        <SecondaryButton
          wrapperStyle={styles.button}
          onPress={onAccept}
          rightIcon={(props) => (
            <CheckMarkIcon {...props} height={15} width={15} />
          )}>
          Accept
        </SecondaryButton>

        <SecondaryButton
          wrapperStyle={styles.button}
          onPress={onDecline}
          rightIcon={(props) => (
            <CloseIcon {...props} height={14} width={14} />
          )}>
          Decline
        </SecondaryButton>
      </View>
    </Layout>
  );
};
