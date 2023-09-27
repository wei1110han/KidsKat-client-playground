import { pressable } from '@/hoc/pressable';
import { View, ViewProps } from 'react-native';
import { BaseProps } from '../types';
import { SIZES } from '../constants';

export interface Props extends BaseProps {}

const Component = ({
  style,
  children,
  disabled,
  pressed,
  leftIcon,
  rightIcon,
  size = 'default',
  ...rest
}: Props) => {
  const height = SIZES[size];

  const styles = getStyles({ pressed, disabled, height });

  return <View></View>;
};

export const TertiaryButton = pressable(Component);
