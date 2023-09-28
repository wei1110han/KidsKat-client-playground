import { StyleSheet } from 'react-native';

interface Args {
  size: number;
  disabled?: boolean;
}

export const getStyles = ({ size, disabled }: Args) =>
  StyleSheet.create({
    wrapper: {
      opacity: disabled ? 0.5 : 1,

      height: size,
      width: size,

      justifyContent: 'center',
      alignItems: 'center',

      borderRadius: 16,
    },
  });
