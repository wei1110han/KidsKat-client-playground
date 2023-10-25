import { Fonts } from '@/themes';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  base: {
    fontFamily: Fonts.regular,
    color: palette.text.default,
  },
  title: {
    fontSize: 32,
    fontWeight: '500',
  },
  mediumTitle: {
    fontSize: 26,
    fontWeight: '500',
  },
  smallTitle: {
    fontSize: 20,
    fontWeight: '500',
    lineHeight: 22,
  },
  subTitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 22,
  },
  headline: { fontSize: 17, fontWeight: '500' },
  headlineMedium: { fontSize: 17, fontWeight: '400' },

  subHeadlineRegular: { fontSize: 15, fontWeight: '400' },
  subHeadline: { fontSize: 15, fontWeight: '600' },
  subHeadlineSemiBold: { fontSize: 15, fontWeight: '500' },
  body: { fontSize: 16 },
  bodySemiBold: { fontSize: 16, fontWeight: '500' },
  bodyLight: { fontSize: 16, fontWeight: '300' },

  bodySmall: { fontSize: 14 },

  footnote: { fontSize: 13 },
  footnoteMedium: { fontSize: 13, fontWeight: '500' },

  caption: { fontSize: 12, fontWeight: '500' },
  smallCaption: { fontSize: 12, fontWeight: '400' },
  smallerCaption: {
    fontSize: 11,
    fontWeight: '400',
  },
  smallerMediumCaption: {
    fontSize: 11,
    fontWeight: '600',
  },

  button: { fontSize: 14, fontWeight: '500' },
});
