import { EVENT_COLORS, EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import { Typography } from '@/components/base';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

interface Props {
  onPress: () => void;
  type: Event.Types;

  flex?: number;
}

export const EventTypeButton = ({ onPress, type, flex }: Props) => {
  const icon = EVENT_ICONS[type];

  return (
    <TouchableOpacity
      style={[styles.wrapper, !!flex && { flex }]}
      activeOpacity={0.6}
      onPress={onPress}>
      {icon}
      <View
        style={[
          styles.plate,
          { backgroundColor: EVENT_COLORS[type] },
          type === 'HEADING_TO' && { marginTop: -6 },
        ]}>
        <Typography style={{ lineHeight: 20 }} color="white" type="bodyBold">
          {EVENT_TITLES[type]}
        </Typography>
      </View>
    </TouchableOpacity>
  );
};
