import { StyleSheet, Text, View } from 'react-native';
import { BaseProps, Styles } from '../types';
import { SIZES } from '../constants';
import { getStyles } from './styles';
import { pressable } from '@/hoc/pressable';

export interface Props extends BaseProps {
  getStyles: (props: Partial<BaseProps>) => Styles;
}

export const Component = ({
  style,
  children,
  disabled,
  pressed,
  leftIcon,
  rightIcon,
  size = 'default',
  getStyles: _getStyles,
  ...rest
}: Props) => {
  const height = SIZES[size];

  const styles = getStyles({
    pressed,
    disabled,
    height,
    getStyles: _getStyles,
  });

  return (
    <View style={[styles.container, style]} {...rest}>
      <View style={styles.content}>
        {leftIcon?.({ color: styles.text.color })}
        <Text style={[styles.text]}>{children}</Text>
        {rightIcon?.({ color: styles.text.color })}
      </View>
    </View>
  );
};

export const BaseButton = pressable<Omit<Props, 'pressed'>>(Component);
