import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { ActionSheetLayout } from '@/components/layouts';
import { Typography } from '@/components/base';
import {
  INVITE_EVENT_ICONS,
  DISABLED_INVITE_EVENT_ICONS,
} from '@/bus/event/constants';
import { styles } from './styles';
import { inviteIconKeyMap } from '@/bus/event/constants';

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
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleIconPress(2)}>
            {activeIcon === 2
              ? INVITE_EVENT_ICONS[inviteIconKeyMap[2]]
              : DISABLED_INVITE_EVENT_ICONS[inviteIconKeyMap[2]]}
            <Typography
              type="smallerCaption"
              children="Birthday"
              style={styles.textUnderIcon}
              color={activeIcon === 2 ? 'blue' : 'tertiary'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleIconPress(3)}>
            {activeIcon === 3
              ? INVITE_EVENT_ICONS[inviteIconKeyMap[3]]
              : DISABLED_INVITE_EVENT_ICONS[inviteIconKeyMap[3]]}
            <Typography
              type="smallerCaption"
              children="Activities"
              style={styles.textUnderIcon}
              color={activeIcon === 3 ? 'blue' : 'tertiary'}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.column}>
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleIconPress(1)}>
            {activeIcon === 1
              ? INVITE_EVENT_ICONS[inviteIconKeyMap[1]]
              : DISABLED_INVITE_EVENT_ICONS[inviteIconKeyMap[1]]}
            <Typography
              type="smallerCaption"
              children="All occasions"
              style={styles.textUnderIcon}
              color={activeIcon === 1 ? 'blue' : 'tertiary'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleIconPress(4)}>
            {activeIcon === 4
              ? INVITE_EVENT_ICONS[inviteIconKeyMap[4]]
              : DISABLED_INVITE_EVENT_ICONS[inviteIconKeyMap[4]]}
            <Typography
              type="smallerCaption"
              children="Sleepover"
              style={styles.textUnderIcon}
              color={activeIcon === 4 ? 'blue' : 'tertiary'}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.column}>
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleIconPress(5)}>
            {activeIcon === 5
              ? INVITE_EVENT_ICONS[inviteIconKeyMap[5]]
              : DISABLED_INVITE_EVENT_ICONS[inviteIconKeyMap[5]]}
            <Typography
              type="smallerCaption"
              children="Party"
              style={styles.textUnderIcon}
              color={activeIcon === 5 ? 'blue' : 'tertiary'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleIconPress(6)}>
            {activeIcon === 6
              ? INVITE_EVENT_ICONS[inviteIconKeyMap[6]]
              : DISABLED_INVITE_EVENT_ICONS[inviteIconKeyMap[6]]}
            <Typography
              type="smallerCaption"
              children="Hangout"
              style={styles.textUnderIcon}
              color={activeIcon === 6 ? 'blue' : 'tertiary'}
            />
          </TouchableOpacity>
        </View>
      </View>
    </ActionSheetLayout>
  );
};

export default InviteIconModal;
