import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = () =>
  StyleSheet.create({
    wrapper: {
      flex: 1,
    },
    content: {
      flex: 1,
      marginTop: 16,
    },
    contentContainerStyles: {
      flexGrow: 1,
      paddingHorizontal: 16,
      paddingVertical: 30,
    },
    switchLabel: {
      flexDirection: 'row',
      alignSelf: 'flex-end',
      gap: 16,
      paddingRight: 24,
      paddingVertical: 12,
      backgroundColor: palette.colors.white,
    },
    monthHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 24,
      marginBottom: 16,
    },
    chevronLeft: {
      transform: [{ rotate: '180deg' }],
    },
    card: {
      marginBottom: 16,
    },
    friendsIcon: {
      color: palette.background.disabled,
    },
    arrow: {
      color: palette.colors.black,
    },
  });
