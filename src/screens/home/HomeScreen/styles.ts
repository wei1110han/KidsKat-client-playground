import { StyleSheet } from 'react-native';

interface Args {
  width: number;
  height: number;
}

export const getStyles = ({ width, height }: Args) =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    emptyAnnouncement: {
      height: height * 0.2,

      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
    },
    eventsByDate: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 16,
      marginTop: 20,
      marginBottom: 12,
    },

    emptyScheduled: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,

      marginTop: 63,

      width: '100%',
    },
    showLess: {
      alignSelf: 'center',
      position: 'absolute',
      bottom: 10,
      width: '100%',
    },
    showLessStatic: {
      marginBottom: 8,
      height: 30,
    },
  });
