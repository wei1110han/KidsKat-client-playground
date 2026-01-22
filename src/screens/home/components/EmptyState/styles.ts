import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingBottom: 110,
    },
    friendsState: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
    },
    mineState: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: 20,
    },
    mineContainer: {
      width: 135,
    },
  });
