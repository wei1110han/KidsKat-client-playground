import React from 'react';
import { Text, TextProps } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';

interface Props extends TextProps {
  type?: keyof typeof styles;
  children: React.ReactNode;
  error?: boolean;
  color?: keyof typeof palette.text;
}

export const Typography = ({
  type = 'body',
  children,
  style,
  color = 'default',
  ...rest
}: Props) => {
  return (
    <Text
      selectable
      style={[styles.base, styles[type], { color: palette.text[color] }, style]}
      {...rest}>
      {children}
    </Text>
  );
};
