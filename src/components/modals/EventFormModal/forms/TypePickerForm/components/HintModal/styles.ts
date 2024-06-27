import { StyleSheet } from 'react-native';

export const getStyles = (width: number) =>
  StyleSheet.create({
    content: {
      width,
      gap: 40,
    },
    description: {
      marginTop: 8,
    },
    slide: {
      alignItems: 'center',
      justifyContent: 'center',
    },
    dots: {
      alignItems: 'center',
      marginTop: 40,
    },
  });
