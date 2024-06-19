import React from 'react';
import { View } from 'react-native';
import { ActionSheetLayout } from '@/components/layouts';

import { styles } from './styles';
import { InviteIconButton } from './components';

interface Props {
  onClose: () => void;
  visible: boolean;
  activeIcon?: number;
  onChange: (value: number) => void;
}

export const InviteIconModal = ({
  onClose,
  visible,
  activeIcon,
  onChange,
}: Props) => {
  const handleIconPress = (selectedIcon: number) => {
    onChange(selectedIcon);
    onClose();
  };

  return (
    <ActionSheetLayout
      title="Choose Invite icon"
      visible={visible}
      onClose={onClose}>
      <View style={styles.iconGridContainer}>
        <View style={styles.column}>
          <InviteIconButton
            iconName={2}
            label="Birthday"
            active={activeIcon === 2}
            onPress={handleIconPress}
          />
          <InviteIconButton
            iconName={3}
            label="Activities"
            active={activeIcon === 3}
            onPress={handleIconPress}
          />
        </View>
        <View style={styles.column}>
          <InviteIconButton
            iconName={1}
            label="All occasions"
            active={activeIcon === 1}
            onPress={handleIconPress}
          />
          <InviteIconButton
            iconName={4}
            label="Sleepover"
            active={activeIcon === 4}
            onPress={handleIconPress}
          />
        </View>
        <View style={styles.column}>
          <InviteIconButton
            iconName={5}
            label="Party"
            active={activeIcon === 5}
            onPress={handleIconPress}
          />
          <InviteIconButton
            iconName={6}
            label="Hangout"
            active={activeIcon === 6}
            onPress={handleIconPress}
          />
        </View>
      </View>
    </ActionSheetLayout>
  );
};

export default InviteIconModal;
