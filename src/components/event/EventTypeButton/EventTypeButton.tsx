import { EVENT_COLORS, EVENT_ICONS, EVENT_TITLES } from '@/bus/event';
import { Typography } from '@/components/base';
import { TouchableOpacity, ViewStyle } from 'react-native';
import { styles } from './styles';
import { Event } from '@/bus/event';
import { OPACITY } from '@/constants';

interface Props {
  onPress?: () => void;
  style?: ViewStyle;
  type: Event.Types;
}

export const EventTypeButton = ({ onPress, type, style }: Props) => {
  const Icon = () => EVENT_ICONS[type];

  const title = EVENT_TITLES[type];

  const color = EVENT_COLORS[type];

  return (
    <TouchableOpacity
      style={[styles.wrapper, style]}
      activeOpacity={OPACITY.ACTIVE}
      disabled={!onPress}
      onPress={onPress}>
      <Icon />
      <Typography type="bodyBold" style={{ color }}>
        {title}
      </Typography>
    </TouchableOpacity>
  );
};
