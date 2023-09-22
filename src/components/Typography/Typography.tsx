import React from 'react';
import { Text, TextProps } from 'react-native';
import { styles } from './styles';

type TypographyTypes =
  | 'title'
  | 'headline'
  | 'subheadline'
  | 'body'
  | 'footnote'
  | 'caption'
  | 'button';

interface Props extends TextProps {
  type?: TypographyTypes;
  children: React.ReactNode;
}

export const Typography = ({
  type = 'body',
  children,
  style,
  ...rest
}: Props) => {
  return (
    <Text style={[styles.base, styles[type], style]} {...rest}>
      {children}
    </Text>
  );
};
