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

const iconsData = [
  { iconName: 2, label: 'Birthday' },
  { iconName: 1, label: 'All occasions' },
  { iconName: 5, label: 'Party' },
  { iconName: 3, label: 'Activities' },
  { iconName: 4, label: 'Sleepover' },
  { iconName: 6, label: 'Hangout' },
];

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
        {iconsData.map(({ iconName, label }) => (
          <View style={styles.column} key={iconName}>
            <InviteIconButton
              iconName={iconName}
              label={label}
              active={activeIcon === iconName}
              onPress={handleIconPress}
            />
          </View>
        ))}
      </View>
    </ActionSheetLayout>
  );
};
