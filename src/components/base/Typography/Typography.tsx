import React from 'react';
import { Platform, Text, TextProps } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';

export interface TypographyProps extends TextProps {
  children: React.ReactNode;
  type?: keyof typeof styles;
  color?: keyof typeof palette.text;
  error?: boolean;
  selectable?: boolean;
  isUnderline?: boolean;
}

export const Typography = ({
  type = 'body',
  children,
  style,
  color = 'default',
  selectable = false,
  isUnderline = false,
  ...rest
}: TypographyProps) => {
  const { disabled, onPress, ...otherProps } = rest;

  const handleClick = (callback: () => void, condition: boolean) =>
    condition && callback();

  return Platform.select({
    ios: (
      <Text
        disabled={disabled}
        onPress={onPress}
        selectable={selectable}
        style={[
          styles.base,
          styles[type],
          { color: palette.text[color] },
          isUnderline && styles.underline,
          style,
        ]}
        {...otherProps}>
        {children}
      </Text>
    ),
    android: (
      <Text
        selectable={selectable}
        onPress={
          onPress ? (e) => handleClick(() => onPress(e), !disabled) : undefined
        }
        style={[
          styles.base,
          styles[type],
          { color: palette.text[color] },
          isUnderline && styles.underline,
          style,
        ]}
        {...otherProps}>
        {children}
      </Text>
    ),
  }) as React.JSX.Element;
};
