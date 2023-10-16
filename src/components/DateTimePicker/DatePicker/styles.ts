import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = (error?: string) =>
  StyleSheet.create({
    wrapper: {
      borderWidth: 1,
      borderColor: error ? palette.system.error : palette.background.disabled,

      borderRadius: 30,

      height: 48,

      flex: 0.35,
      alignItems: 'center',
      justifyContent: 'center',
    },
  });
