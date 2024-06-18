import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { ActionSheetLayout } from '@/components/layouts';
import { Typography } from '@/components/base';
import { EVENT_ICONS } from '@/bus/event';
import { styles } from './styles';

interface Props {
  onClose: () => void;
  visible: boolean;
  value: number;
}

export const InviteIconModal = ({ onClose, visible, value }: Props) => {
  const Icon = EVENT_ICONS['INVITE'];
  const Icon1 = EVENT_ICONS['BIRTHDAY'];
  const Icon2 = EVENT_ICONS['ACTIVITIES'];
  const Icon3 = EVENT_ICONS['HANGOUT'];
  const Icon4 = EVENT_ICONS['SLEEPOVER'];
  const Icon5 = EVENT_ICONS['PARTY'];

  const handleIconPress = (selectedIcon: any) => {
    console.log('Selected icon:', selectedIcon);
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
            {Icon1}
            <Typography
              type="smallerCaption"
              children="Birthday"
              style={styles.textUnderIcon}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleIconPress(1)}>
            {Icon2}
            <Typography
              type="smallerCaption"
              children="Activites"
              style={styles.textUnderIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.column}>
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleIconPress(3)}>
            {Icon}
            <Typography
              type="smallerCaption"
              children="All occasions"
              style={styles.textUnderIcon}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.item, { top: 5 }]}
            onPress={() => handleIconPress(4)}>
            {Icon4}
            <Typography
              type="smallerCaption"
              children="Sleepover"
              style={styles.textUnderIcon}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.column}>
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleIconPress(5)}>
            {Icon5}
            <Typography
              type="smallerCaption"
              children="Party"
              style={styles.textUnderIcon}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.item}
            onPress={() => handleIconPress(6)}>
            {Icon3}
            <Typography
              type="smallerCaption"
              children="Hangout"
              style={styles.textUnderIcon}
            />
          </TouchableOpacity>
        </View>
      </View>
    </ActionSheetLayout>
  );
};
