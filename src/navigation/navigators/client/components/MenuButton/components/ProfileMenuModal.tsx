import { ActionSheetLayout, Container, MenuCard } from '@/components';
import { View } from 'react-native';
import { useEffect, useRef } from 'react';

import { CLOSE_MODAL_TIMEOUT } from '@/constants';
import { styles } from './styles';
import { MenuKey, MENU_CONFIG, menuColorMap } from './constants';

interface Props {
  isOpened: boolean;
  onClose: () => void;
  onOpenFriends: () => void;
  onOpenFamilyDetail: () => void;
  onOpenSettings: () => void;
}

export const ProfileMenuModal = ({
  isOpened,
  onClose,
  onOpenSettings,
  onOpenFamilyDetail,
  onOpenFriends,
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

  const actionMap: Record<MenuKey, () => void> = {
    [MenuKey.Friends]: onOpen(onOpenFriends),
    [MenuKey.Profile]: onOpen(onOpenFamilyDetail),
    [MenuKey.Settings]: onOpen(onOpenSettings),
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <ActionSheetLayout onClose={onClose} visible={isOpened} title="">
      <Container gap="small">
        <View style={styles.section}>
          {Object.values(MenuKey).map((key) => {
            const config = MENU_CONFIG[key];
            const color = menuColorMap[config.color];

            return (
              <MenuCard
                key={key}
                title={config.title}
                onPress={actionMap[key]}
                color={color}
                Icon={config.Icon}
              />
            );
          })}
        </View>
      </Container>
    </ActionSheetLayout>
  );
};
