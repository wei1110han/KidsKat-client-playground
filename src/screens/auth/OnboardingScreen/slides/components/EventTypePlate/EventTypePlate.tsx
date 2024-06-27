import { EVENT_COLORS, EVENT_TITLES, Event } from '@/bus/event';
import { Typography } from '@/components';
import { View } from 'react-native';
import { styles } from './styles';

interface Props {
  type: Event.Types;
  withoutStaticSizes?: boolean;
}

export const EventTypePlate = ({ type, withoutStaticSizes }: Props) => (
  <View
    style={[
      styles.wrapper,
      !withoutStaticSizes && { width: 130, height: 40 },
      withoutStaticSizes && { borderRadius: 10 },
      { backgroundColor: EVENT_COLORS[type] },
    ]}>
    <Typography color="white" type="bodyBold">
      {EVENT_TITLES[type]}
    </Typography>
  </View>
);
