import React from 'react';
import { Text, View, ViewProps } from 'react-native';
import { SvgProps } from 'react-native-svg';
import { pressable } from '@/hoc/pressable';
import { getStyles } from './styles';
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

export const SecondaryButton = pressable<Omit<Props, 'pressed'>>(Component);
