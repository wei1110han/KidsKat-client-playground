import {
  ActionSheetLayout,
  Container,
  SecondaryButton,
  Typography,
} from '@/components';
import { View } from 'react-native';
import SadDog from '@/assets/icons/sad-dog.svg';
import EditIcon from '@/assets/icons/edit.svg';
import { styles } from './styles';
import { openSystemNotifications } from '@/helpers';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export const NotificationOpenSettingsModal = ({ visible, onClose }: Props) => {
  return (
    <ActionSheetLayout onClose={onClose} visible={visible} title="">
      <View style={styles.iconContainer}>
        <SadDog />
      </View>

      <Container gap="small">
        <View style={styles.content}>
          <View style={styles.textContainer}>
            <Typography color="secondary" style={styles.text} type="bodySmall">
              KidsKat notifications are currently turned off{'\n'}
              on your device. Please go to your device’s{'\n'}
              notification settings to enable them:
            </Typography>
          </View>
          <SecondaryButton
            rightIcon={EditIcon}
            onPress={openSystemNotifications}
            wrapperStyle={styles.button}>
            Edit device settings
          </SecondaryButton>
        </View>
      </Container>
    </ActionSheetLayout>
  );
};
