import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { getStyles } from './styles';
import { OPACITY } from '@/constants';

type PaddingKeys = 'big' | 'small';
type Paddings = {
  [key in PaddingKeys]: [number, number];
};

export interface Props extends TouchableOpacityProps {
  onPress: () => void;
  size?: PaddingKeys;
  pressable?: boolean;
  isActive?: boolean;
  isSmallText?: boolean;
}

const PADDINGS: Paddings = {
  big: [10, 4],
  small: [2, 4],
};

export const Group = ({
  size = 'big',
  isActive,
  children,
  pressable = true,
  style,
  disabled,
  isSmallText,
  ...rest
}: Props) => {
  const styles = getStyles({ isActive, disabled });

  const [paddingVertical, paddingHorizontal] = PADDINGS[size];

  return (
    <TouchableOpacity
      {...rest}
      disabled={disabled}
      style={[styles.wrapper, { paddingVertical, paddingHorizontal }, style]}
      activeOpacity={pressable ? OPACITY.ACTIVE : OPACITY.NONE}>
      <Text style={[styles.text, isSmallText && styles.smallText]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
};
