import { StyleSheet } from 'react-native';

interface Args {
  gap: number;
  isMargin?: boolean;
}

export const getStyles = ({ gap, isMargin }: Args) =>
  StyleSheet.create({
    wrapper: {
      [`${isMargin ? 'margin' : 'padding'}Horizontal`]: gap,
    },
  });
