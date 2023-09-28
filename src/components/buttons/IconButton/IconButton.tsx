import { Animated, View } from 'react-native';
import { getStyles } from './styles';
import { pressable } from '@/hoc/pressable';
import { ViewProps } from 'react-native-svg/lib/typescript/fabric/utils';
import { useAnimation } from './useAnimation';

interface Props extends ViewProps {
  size: number;
  pressed: boolean;
  disabled?: boolean;
}

export const Component = ({
  size,
  children,
  pressed,
  disabled,
  ...rest
}: Props) => {
  const styles = getStyles({ size, disabled });
  const { backgroundColor } = useAnimation(pressed);

  return (
    <Animated.View
      {...rest}
      style={[styles.wrapper, { backgroundColor }, rest.style]}>
      {children}
    </Animated.View>
  );
};

export const IconButton = pressable<Omit<Props, 'pressed'>>(Component);
