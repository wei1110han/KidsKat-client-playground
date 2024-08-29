import {
  ActionSheetLayout,
  Container,
  MenuCard,
  PersonCard,
  Typography,
} from '@/components';
import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import { Dispatch, SetStateAction } from 'react';

interface Props {
  isOpened: boolean;
  onClose: () => void;

  onOpenFamilyDetail: () => void;
  onOpenSettings: () => void;
}

export const ProfileMenuModal = ({
  isOpened,
  onClose,
  onOpenSettings,
  onOpenFamilyDetail,
}: Props) => {
  const onOpen = (callback: () => void) => () => {
    callback();
    onClose();
  };

  return (
    <ActionSheetLayout onClose={onClose} visible={isOpened} title="">
      <Container gap="small">
        <View style={styles.section}>
          <MenuCard title="Profile" onPress={onOpen(onOpenFamilyDetail)} />
          <MenuCard title="Settings" onPress={onOpen(onOpenSettings)} />
        </View>
      </Container>
    </ActionSheetLayout>
  );
};
