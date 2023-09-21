import React from 'react';
import {Text, StyleSheet, View, ViewProps} from 'react-native';
import {SvgProps} from 'react-native-svg';

import {pressable} from '@/hoc/pressable';
import palette from '@/themes/palettes/light.palette';

type IconRenderer = (props: SvgProps) => React.ReactNode;

interface Props extends ViewProps {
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
  const styles = getStyles({pressed, disabled});

  return (
    <View style={[styles.container, style]} {...rest}>
      <View style={styles.content}>
        {leftIcon?.({color: styles.text.color})}
        <Text style={[styles.text]}>{children}</Text>
        {rightIcon?.({color: styles.text.color})}
      </View>
    </View>
  );
};

export const Button = pressable(Component);

const getStyles = (props: Partial<Props>) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      paddingHorizontal: 14,
      paddingVertical: 10,
      backgroundColor: props.pressed ? palette.colors.black : 'transparent',
      borderRadius: 50,
      borderWidth: 1,
      borderColor: palette.colors.black,
      opacity: props.disabled ? 0.8 : 1,
    },
    content: {
      flexDirection: 'row',
      alignItems: 'center',
      color: 'red',
      gap: 8,
    },
    text: {
      color: props.pressed ? palette.text.white : palette.text.default,
      fontSize: 14,
      fontWeight: '600',
    },
  });
