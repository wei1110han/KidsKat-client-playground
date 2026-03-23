import {
  TouchableOpacity,
  View,
  TouchableOpacityProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { getStyles } from './styles';
import { HIT_SLOP, OPACITY } from '@/constants';

interface Props extends TouchableOpacityProps {
  disabled?: boolean;
  padding?: number;
  pressable?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
}

export const IconButton = ({
  children,
  disabled,
  padding,
  contentContainerStyle,
  pressable = true,
  ...rest
}: Props) => {
  const styles = getStyles({ disabled, padding });

  return (
    <View style={contentContainerStyle}>
      <TouchableOpacity
        {...rest}
        hitSlop={HIT_SLOP}
        activeOpacity={OPACITY.ACTIVE}
        disabled={!pressable}
        style={[styles.wrapper, rest.style]}>
        {children}
      </TouchableOpacity>
    </View>
  );
};
