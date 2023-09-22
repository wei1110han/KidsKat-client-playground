import { Fonts } from '@/themes';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  base: {
    fontFamily: Fonts.regular,
    color: palette.text.default,
    paddingBottom: 8, // TODO remove
  },
  title: {
    fontSize: 32,
    fontWeight: '600',
  },
  headline: { fontSize: 17, fontWeight: '500' },
  subheadline: { fontSize: 15 },
  body: { fontSize: 16 },
  footnote: { fontSize: 13 },
  caption: { fontSize: 12, fontWeight: '500' },
  button: { fontSize: 14, fontWeight: '600' },
});
