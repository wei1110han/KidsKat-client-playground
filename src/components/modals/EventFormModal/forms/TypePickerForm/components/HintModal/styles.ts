import { StyleSheet } from 'react-native';

export const getStyles = (width: number) =>
  StyleSheet.create({
    content: {
      width,
      gap: 40,
    },
    eventPic: {
      alignSelf: 'center',
    },
    dots: {
      marginTop: 30,
    },
    col25: {
      gap: 25,
    },
    col5: {
      gap: 5,
    },
    row10: {
      flexDirection: 'row',
      gap: 10,
    },
    shrink: {
      flexShrink: 1,
    },
  });
