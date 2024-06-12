import React from 'react';
import { Text, TextProps } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';

type TypographyTypes =
  | 'badge'
  | 'title'
  | 'headline'
  | 'headlineMedium'
  | 'subHeadline'
  | 'body'
  | 'bodySemiBold'
  | 'bodySmall'
  | 'footnote'
  | 'footnoteMedium'
  | 'caption'
  | 'button'
  | 'subTitle'
  | 'subHeadlineSemiBold'
  | 'smallTitle'
  | 'smallCaption'
  | 'smallerCaption'
  | 'smallerMediumCaption'
  | 'subHeadlineRegular'
  | 'bodyLight'
  | 'mediumTitle'
  | 'today'
  | 'plateEventCardName';

interface Props extends TextProps {
  type?: TypographyTypes;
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
      style={[styles.base, styles[type], { color: palette.text[color] }, style]}
      {...rest}>
      {children}
    </Text>
  );
};
