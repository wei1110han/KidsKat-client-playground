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
    fontFamily: Fonts.medium,
  },
  mediumTitle: {
    fontSize: 26,
    fontWeight: '500',
    fontFamily: Fonts.medium,
  },
  smallTitle: {
    fontSize: 20,
    fontWeight: '500',
    lineHeight: 28,
    fontFamily: Fonts.medium,
  },
  titleRegular: {
    fontSize: 24,
    fontFamily: Fonts.regular,
  },
  titleBold: {
    fontSize: 24,
    fontFamily: Fonts.bold,
  },
  subTitle: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 24,
    fontFamily: Fonts.semiBold,
  },
  headlineLower: {
    fontSize: 14,
    fontWeight: '400',
    fontFamily: Fonts.regular,
    lineHeight: 19.6,
  },
  headline: {
    fontSize: 17,
    fontWeight: '500',
    lineHeight: 20,
    fontFamily: Fonts.medium,
  },
  headlineSmall: {
    fontSize: 16,
    fontWeight: '400',
    fontFamily: Fonts.regular,
    lineHeight: 22,
  },
  headlineMedium: {
    fontSize: 17,
    fontWeight: '400',
    fontFamily: Fonts.medium,
    lineHeight: 24,
  },

  subHeadlineRegular: { fontSize: 15, fontWeight: '400' },
  headlineLight: {
    fontSize: 20,
    fontWeight: '400',
    lineHeight: 28,
    fontFamily: Fonts.regular,
  },
  headlineBold: {
    fontSize: 20,
    fontWeight: '500',
    lineHeight: 28,
    fontFamily: Fonts.medium,
  },
  headlineLarge: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    lineHeight: 19.6,
  },
  subHeadline: {
    fontSize: 15,
    fontWeight: '600',

    fontFamily: Fonts.semiBold,
  },
  subHeadlineSemiBold: {
    fontSize: 15,
    fontWeight: '500',
    fontFamily: Fonts.medium,
  },
  body: { fontSize: 16 },
  bodyBold: { fontSize: 16, fontWeight: '600', fontFamily: Fonts.bold },

  bodySemiBold: { fontSize: 16, fontWeight: '500', fontFamily: Fonts.medium },
  bodyLight: {
    fontSize: 16,
    fontWeight: '300',
    fontFamily: Fonts.light,
    lineHeight: 22,
  },

  bodySmall: { fontSize: 14, lineHeight: 20 },
  bodySmallBold: { fontSize: 14, fontWeight: '700', fontFamily: Fonts.bold },

  footnote: { fontSize: 13 },
  footnoteMedium: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 16,
    fontFamily: Fonts.medium,
  },
  footnoteBold: {
    fontSize: 13,
    fontWeight: '700',
    fontFamily: Fonts.bold,
    lineHeight: 20,
  },
  footnoteBold2: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: Fonts.bold,
  },
  caption: {
    fontSize: 12,
    fontWeight: '500',
    fontFamily: Fonts.medium,
    lineHeight: 16,
  },
  smallCaption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    fontFamily: Fonts.medium,
  },
  smallerCaption: {
    fontSize: 11,
    fontWeight: '400',
    fontFamily: Fonts.medium,
  },
  smallerLightCaption: {
    fontSize: 11,
    fontWeight: '300',
    fontFamily: Fonts.light,
  },
  tagLabel: {
    fontSize: 11,
    fontWeight: '500',
    fontFamily: Fonts.medium,
    lineHeight: 14,
  },
  badge: {
    fontSize: 11,
    fontWeight: '400',
    fontFamily: Fonts.medium,
    lineHeight: 14,
  },
  smallerMediumCaption: {
    fontSize: 11,
    fontWeight: '600',
    fontFamily: Fonts.semiBold,
  },
  hint: {
    fontSize: 10,
    fontWeight: '400',
    fontFamily: Fonts.regular,
  },
  hintMedium: {
    fontSize: 13,
    fontWeight: '400',
    fontFamily: Fonts.regular,
    lineHeight: 20,
  },

  button: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 20,
    fontFamily: Fonts.medium,
  },
  boldText: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 18,
    fontFamily: Fonts.bold,
  },
  largeText: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
    fontFamily: Fonts.bold,
  },
  poorStoryRegular: {
    fontSize: 20,
    fontWeight: '400',
    fontFamily: Fonts.poorStoryRegular,
    lineHeight: 28,
  },
  jakartaSemibold: {
    fontSize: 14,
    fontWeight: '600',
    fontFamily: Fonts.jakartaSemiBold,
    lineHeight: 21,
  },
  underline: {
    textDecorationLine: 'underline',
  },
});
