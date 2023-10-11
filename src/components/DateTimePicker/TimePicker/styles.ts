import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = (error?: string) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    field: {
      borderWidth: 1,
      borderColor: error ? palette.system.error : palette.background.disabled,

      borderRadius: 30,

      height: 48,

      alignItems: 'center',
      justifyContent: 'center',
    },
    picker: {
      position: 'absolute',
      top: 32,
    },
  });
