import { StyleSheet } from 'react-native';

interface Args {
  scrollable?: boolean;
  width: number;
  length: number;
}

export const getStyles = ({ scrollable, width, length }: Args) =>
  StyleSheet.create({
    wrapper: scrollable
      ? {
          minWidth:
            width * (length > 4 ? 0.25 : 1 / length) -
            (length > 4 ? 16 : length * 4),
        }
      : {
          flex: 1,
        },
    content: {
      paddingHorizontal: 4,
      paddingVertical: 6,

      borderRadius: 24,

      alignItems: 'center',
      justifyContent: 'center',
    },
  });
