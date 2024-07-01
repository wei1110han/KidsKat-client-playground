import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    wrapper: {
      marginHorizontal: 12,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: palette.border.default,
      paddingVertical: 12,
      paddingHorizontal: 16,
      justifyContent: 'flex-start',
      marginTop: 36,
    },
    unlimitedWrapper: { alignItems: 'center', marginTop: 16 },
    unlimited: { textAlign: 'center', marginTop: 12 },
    unlimitedText: { textAlign: 'center', marginTop: 20 },
    footer: {
      marginTop: 16,
    },
    underlineText: {
      textDecorationLine: 'underline',
    },
  });
