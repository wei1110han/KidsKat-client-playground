import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Typography } from '@/components/base';
import {
  INVITE_EVENT_ICONS,
  DISABLED_INVITE_EVENT_ICONS,
} from '@/bus/event/constants';
import { styles } from './styles';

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
    <View style={styles.icon}>
      {active
        ? INVITE_EVENT_ICONS[iconName]
        : DISABLED_INVITE_EVENT_ICONS[iconName]}
    </View>

    <Typography
      type="smallerCaption"
      style={styles.textUnderIcon}
      color={active ? 'blue' : 'tertiary'}>
      {label}
    </Typography>
  </TouchableOpacity>
);
