import { StyleSheet } from 'react-native';

interface Args {
  disabled?: boolean;
}

export const getStyles = ({ disabled }: Args) =>
  StyleSheet.create({
    wrapper: {
      opacity: disabled ? 0.5 : 1,

      padding: 12,

      justifyContent: 'center',
      alignItems: 'center',

      borderRadius: 24,
    },
  });
