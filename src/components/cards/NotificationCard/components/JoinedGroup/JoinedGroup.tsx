import { View } from 'react-native';
import { Layout } from '../Layout';
import { Notification } from '@/bus/notification';
import { Typography } from '@/components/base';

import CloseIcon from '@/assets/icons/close.svg';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { commonStyles as styles } from '../commonStyles';
import { NotificationIcon } from '../components';

interface Props {
  notification: Notification.Item;

  onRemove: () => void;
}

export const JoinedGroup = ({ notification, onRemove }: Props) => {
  return (
    <Layout>
      <View style={styles.wrapper}>
        <NotificationIcon
          type={notification.event?.type}
          status={notification.event?.status}
        />

        <Typography numberOfLines={1} type="headline">
          {notification?.senderFamily?.nickname}
        </Typography>
        <Typography
          numberOfLines={1}
          style={styles.subTitle}
          type="smallCaption">
          connected to this group
        </Typography>

        <IconButton style={styles.close} onPress={onRemove}>
          <CloseIcon height={16} width={16} color={palette.text.hints} />
        </IconButton>
      </View>
      <Typography type="bodySmall">{notification?.group?.name}</Typography>
    </Layout>
  );
};
