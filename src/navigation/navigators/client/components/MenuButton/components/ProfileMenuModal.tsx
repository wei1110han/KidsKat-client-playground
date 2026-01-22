import { ActionSheetLayout, Container, MenuCard } from '@/components';
import { View } from 'react-native';
import { styles } from './styles';
import { CLOSE_MODAL_TIMEOUT } from '@/constants';
import { useRef } from 'react';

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
  const timeoutRef = useRef<number | null>(null);

  const onOpen = (callback: () => void) => () => {
    onClose();

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      callback();
      timeoutRef.current = null;
    }, CLOSE_MODAL_TIMEOUT);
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
