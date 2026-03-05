import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    wrapperBase: {
      borderColor: palette.icon.stroke,
      borderWidth: 1,
      borderRadius: 24,
      padding: 4,
      flex: 1,
      marginRight: 8,
    },
    view: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      gap: 4,
    },
    scrollViewContainer: {
      gap: 4,
    },
    wrapperParent: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    switchText: {
      fontSize: 14,
      color: palette.text.white,
      fontWeight: '600',
    },
  });
