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
      alignItems: 'center',
      justifyContent: 'center',
      width: 135,
      height: 135,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: palette.icon.strokeLight,
      padding: 10,
      gap: 10,
    },
    tabLabel: {
      textTransform: 'capitalize',
    }
  });
