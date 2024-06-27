import { View } from 'react-native';
import { Layout } from '../Layout';
import { Notification } from '@/bus/notification';
import { Typography } from '@/components/base';

import CloseIcon from '@/assets/icons/close.svg';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';

interface Props {
  notification: Notification.Item;

  onRemove: () => void;
}

export const RequestNotAccepted = ({ notification, onRemove }: Props) => {
  return (
    <Layout>
      <View style={styles.wrapper}>
        <Typography type="headline">
          {notification.senderFamily?.nickname}
        </Typography>
        <Typography
          style={styles.subTitle}
          type="smallCaption"
          color="tertiary">
          Request not accepted
        </Typography>

        <IconButton onPress={onRemove}>
          <CloseIcon height={16} width={16} color={palette.text.hints} />
        </IconButton>
      </View>
    </Layout>
  );
};
