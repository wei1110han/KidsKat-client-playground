import React from 'react';
import { Platform, Text, TextProps } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';

export interface TypographyProps {
  type?: keyof typeof styles;
  color?: keyof typeof palette.text;
  error?: boolean;
}

interface Props extends TextProps, TypographyProps {
  children: React.ReactNode;
}

export const Typography = ({
  type = 'body',
  children,
  style,
  color = 'default',
  ...rest
}: Props) => {
  const { disabled, onPress, ...otherProps } = rest;

  const handleClick = (callback: () => void, condition: boolean) =>
    condition && callback();

  return Platform.select({
    ios: (
      <Text
        disabled={disabled}
        onPress={onPress}
        selectable
        style={[
          styles.base,
          styles[type],
          { color: palette.text[color] },
          style,
        ]}
        {...otherProps}>
        {children}
      </Text>
    ),
    android: (
      <Text
        selectable
        onPress={
          onPress ? e => handleClick(() => onPress(e), !disabled) : undefined
        }
        style={[
          styles.base,
          styles[type],
          { color: palette.text[color] },
          style,
        ]}
        {...otherProps}>
        {children}
      </Text>
    ),
  }) as React.JSX.Element;
};
