import { Animated, View } from 'react-native';
import { BaseProps, Styles } from '../types';
import { SIZES } from '../constants';
import { getStyles } from './styles';
import { pressable } from '@/hoc/pressable';
import { useAnimation } from './useAnimation';
import { Typography } from '@/components';

export interface Props extends BaseProps {
  getStyles: (props: Partial<BaseProps>) => Styles;
  pressedBackground: string;
  defaultBackground: string;

  isTouchableOpacity?: boolean;
}

export const Component = ({
  style,
  children,
  disabled,
  pressed,
  leftIcon,
  rightIcon,
  size = 'default',
  defaultBackground,
  pressedBackground,
  getStyles: _getStyles,
  isTouchableOpacity,
  typographyType = 'subHeadline',
  ...rest
}: Props) => {
  const { backgroundColor, opacity } = useAnimation({
    defaultBackground,
    pressed,
    pressedBackground,
  });
  const height = SIZES[size];

  const styles = getStyles({
    pressed,
    disabled,
    height,
    getStyles: _getStyles,
  });

  return (
    <Animated.View
      style={[
        styles.container,
        { backgroundColor },
        isTouchableOpacity && { opacity },
        style,
      ]}
      {...rest}>
      <View style={styles.content}>
        {leftIcon?.({
          color: styles.text.color,
          style: disabled ? { opacity: 0.6 } : {},
        })}
        {children && (
          <Typography type={typographyType} style={styles.text}>
            {children}
          </Typography>
        )}
        {rightIcon?.({
          color: styles.text.color,
          style: disabled ? { opacity: 0.6 } : {},
        })}
      </View>
    </Animated.View>
  );
};

export const BaseButton = pressable<Omit<Props, 'pressed'>>(Component);
