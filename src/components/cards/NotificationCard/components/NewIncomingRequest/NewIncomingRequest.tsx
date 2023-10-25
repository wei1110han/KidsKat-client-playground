import { View } from 'react-native';
import { Layout } from '../Layout';
import { Notification } from '@/bus/notification';
import { Typography } from '@/components/base';

import CloseIcon from '@/assets/icons/close.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';

import { IconButton, SecondaryButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useData } from './useData';

interface Props {
  notification: Notification.Item;

  onRemove: () => void;
}

export const NewIncomingRequest = ({ notification, onRemove }: Props) => {
  const { onAccept, onDecline } = useData({ notification, onRemove });

  return (
    <Layout>
      <View style={styles.wrapper}>
        <Typography type="headline">Rogersons</Typography>
        <Typography
          style={styles.subTitle}
          type="smallCaption"
          color="tertiary">
          Want to be your friend
        </Typography>

        <IconButton onPress={onRemove}>
          <CloseIcon height={16} width={16} color={palette.text.hints} />
        </IconButton>
      </View>
      <Typography type="bodySmall">Hi! It’s Linda from school</Typography>
      <View style={styles.footer}>
        <SecondaryButton
          wrapperStyle={styles.button}
          onPress={onAccept}
          rightIcon={props => (
            <CheckMarkIcon {...props} height={15} width={15} />
          )}>
          Accept
        </SecondaryButton>

        <SecondaryButton
          wrapperStyle={styles.button}
          onPress={onDecline}
          rightIcon={props => <CloseIcon {...props} height={14} width={14} />}>
          Decline
        </SecondaryButton>
      </View>
    </Layout>
  );
};
