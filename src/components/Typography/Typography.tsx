import React from 'react';
import { Text, TextProps } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';

type TypographyTypes =
  | 'title'
  | 'headline'
  | 'subheadline'
  | 'body'
  | 'footnote'
  | 'caption'
  | 'button'
  | 'subTitle';

interface Props extends TextProps {
  type?: TypographyTypes;
  children: React.ReactNode;
  error?: boolean;
}

export const Typography = ({
  type = 'body',
  children,
  style,
  error,
  ...rest
}: Props) => {
  return (
    <Text
      style={[
        styles.base,
        styles[type],
        error && { color: palette.system.error },
        style,
      ]}
      {...rest}>
      {children}
    </Text>
  );
};
