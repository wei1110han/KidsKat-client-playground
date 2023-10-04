import {
  ActionSheetLayout,
  Container,
  MenuCard,
  PersonCard,
  Typography,
} from '@/components';
import { View } from 'react-native';
import { styles } from './styles';

interface Props {
  isOpened: boolean;
  onClose: () => void;

  onOpenProfile: () => void;
  onOpenSettings: () => void;
}

export const ProfileMenuModal = ({
  isOpened,
  onClose,
  onOpenSettings,
  onOpenProfile,
}: Props) => {
  const onOpen = (callback: () => void) => () => {
    callback();
    onClose();
  };

  return (
    <ActionSheetLayout
      onClose={onClose}
      visible={isOpened}
      title="Show events for">
      <Container gap="small">
        <View style={styles.section}>
          <PersonCard
            person={{ title: 'Family' }}
            isActive
            onPress={() => {}}
          />
        </View>

        <View style={styles.section}>
          <Typography style={styles.title} type="subHeadlineSemiBold">
            Account
          </Typography>
          <MenuCard title="Profile" onPress={onOpen(onOpenProfile)} />
          <MenuCard title="Settings" onPress={onOpen(onOpenSettings)} />
        </View>
      </Container>
    </ActionSheetLayout>
  );
};
