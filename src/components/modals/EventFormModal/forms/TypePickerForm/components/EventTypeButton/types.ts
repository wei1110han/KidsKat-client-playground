import { Event } from '@/bus/event';
import { ViewStyle } from 'react-native';

export interface Props {
  onPress?: () => void;
  style?: ViewStyle;
  type: Event.Types;
}
