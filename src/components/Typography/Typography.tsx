import {Fonts} from '@/themes';
import palette from '@/themes/palettes/light.palette';
import React from 'react';
import {Text, StyleSheet, TextProps} from 'react-native';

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

const styles = StyleSheet.create({
  base: {
    fontFamily: Fonts.regular,
    color: palette.text.default,
    paddingBottom: 8, // TODO remove
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
  },
  headline: {fontSize: 17, fontWeight: '500'},
  subheadline: {fontSize: 15},
  body: {fontSize: 16},
  footnote: {fontSize: 13},
  caption: {fontSize: 12, fontWeight: '500'},
  button: {fontSize: 14, fontWeight: '600'},
});
