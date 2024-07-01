import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = (isChangeButton: boolean) =>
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
    basicWrapper: { alignItems: 'center', marginTop: 16 },
    basic: { textAlign: 'center', marginTop: 32, marginHorizontal: 20 },
    basicText: { textAlign: 'center' },
    footer: { marginTop: isChangeButton ? 24 : 36 },
    btn: {
      marginHorizontal: 24,
    },
  });
