import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Typography } from '@/components/base';
import {
  INVITE_EVENT_ICONS,
  DISABLED_INVITE_EVENT_ICONS,
} from '@/bus/event/constants';
import { styles } from './styles';
import { inviteIconKeyMap } from '@/bus/event/constants';

interface IconProps {
  active: boolean;
  iconName: number;
  label: string;
  onPress: (iconName: number) => void;
}

export const InviteIconButton: React.FC<IconProps> = ({
  active,
  iconName,
  label,
  onPress,
}) => (
  <TouchableOpacity style={styles.item} onPress={() => onPress(iconName)}>
    {active
      ? INVITE_EVENT_ICONS[inviteIconKeyMap[iconName]]
      : DISABLED_INVITE_EVENT_ICONS[inviteIconKeyMap[iconName]]}
    <Typography
      type="smallerCaption"
      children={label}
      style={styles.textUnderIcon}
      color={active ? 'blue' : 'tertiary'}
    />
  </TouchableOpacity>
);
