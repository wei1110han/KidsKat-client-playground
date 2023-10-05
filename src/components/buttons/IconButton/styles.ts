import { StyleSheet } from 'react-native';

interface Args {
  disabled?: boolean;
  padding?: number;
}

export const getStyles = ({ disabled, padding = 12 }: Args) =>
  StyleSheet.create({
    wrapper: {
      opacity: disabled ? 0.5 : 1,

      padding,

      justifyContent: 'center',
      alignItems: 'center',

      borderRadius: 24,
      aspectRatio: 1,
    },
  });
