import React from 'react';
import { View } from 'react-native';
import { ActionSheetLayout } from '@/components/layouts';
import { styles } from './styles';
import { InviteIconButton } from './components';
import { InviteEventIcons } from '@/bus/event';

interface Props {
  onClose: () => void;
  visible: boolean;
  activeIcon?: number;
  onChange: (value: number) => void;
}

const iconsData = [
  { iconName: InviteEventIcons.Birthday, label: 'Birthday' },
  { iconName: InviteEventIcons.Occasions, label: 'All occasions' },
  { iconName: InviteEventIcons.Party, label: 'Party' },
  { iconName: InviteEventIcons.Activities, label: 'Activities' },
  { iconName: InviteEventIcons.Sleepover, label: 'Sleepover' },
  { iconName: InviteEventIcons.Hangout, label: 'Hangout' },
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
          <InviteIconButton
            key={iconName}
            iconName={iconName}
            label={label}
            active={activeIcon === iconName}
            onPress={handleIconPress}
          />
        ))}
      </View>
    </ActionSheetLayout>
  );
};
