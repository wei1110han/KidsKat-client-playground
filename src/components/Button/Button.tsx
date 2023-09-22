import React from 'react';
import { Text, View, ViewProps } from 'react-native';
import { SvgProps } from 'react-native-svg';
import { pressable } from '@/hoc/pressable';
import { getStyles } from './styles';

type IconRenderer = (props: SvgProps) => React.ReactNode;

export interface Props extends ViewProps {
  pressed: boolean;
  disabled?: boolean;
  leftIcon?: IconRenderer;
  rightIcon?: IconRenderer;
}

const Component = ({
  style,
  children,
  disabled,
  pressed,
  leftIcon,
  rightIcon,
  ...rest
}: Props) => {
  const styles = getStyles({ pressed, disabled });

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

export const Button = pressable(Component);
