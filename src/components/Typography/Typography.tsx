import {Fonts} from '@/themes';
import pallete from '@/themes/palettes/light.palette';
import React from 'react';
import {Text, StyleSheet, StyleProp, TextStyle} from 'react-native';

interface Props extends Partial<Text> {
  type?:
    | 'title'
    | 'headline'
    | 'subheadline'
    | 'body'
    | 'footnote'
    | 'caption'
    | 'button';
  children: React.ReactNode;
  style?: StyleProp<TextStyle>;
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
    color: pallete.text.default,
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
