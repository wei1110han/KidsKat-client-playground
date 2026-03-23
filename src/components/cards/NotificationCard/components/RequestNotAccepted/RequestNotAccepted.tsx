import { View } from 'react-native';
import { Layout } from '../Layout';
import { Notification } from '@/bus/notification';
import { Typography } from '@/components/base';
import CloseIcon from '@/assets/icons/close.svg';
import { IconButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { formatDateMonth } from '@/helpers';

interface Props {
  notification: Notification.Item;

  onRemove: () => void;
}

export const RequestNotAccepted = ({
  notification = {} as Notification.Item,
  onRemove,
}: Props) => {
  const { createdAt, updatedAt, senderFamily } = notification || {};
  const nickname = senderFamily?.nickname ?? '';

  return (
    <Layout>
      <View style={styles.wrapper}>
        <Typography numberOfLines={1} type="headline" style={styles.nickname} selectable={false}>
          {nickname}
        </Typography>
        <Typography
          style={styles.subTitle}
          type="smallCaption"
          color="tertiary">
          Request not accepted
        </Typography>

        <View>
          <IconButton onPress={onRemove}>
            <CloseIcon height={16} width={16} color={palette.text.hints} />
          </IconButton>

          <Typography
            style={styles.subTitle}
            type="smallCaption"
            color="darkDisabled">
            {formatDateMonth(updatedAt || createdAt)}
          </Typography>
        </View>
      </View>
    </Layout>
  );
};
