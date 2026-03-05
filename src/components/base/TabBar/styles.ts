import { StyleSheet } from 'react-native';
import { TAB_BAR_HEIGHT, TAB_HEIGHT } from './constants';
import palette from '@/themes/palettes/light.palette';
import { BORDER_RADIUS_FULL } from '@/constants';

export const getStyles = () =>
  StyleSheet.create({
    wrapper: {
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: palette.background.light,
      height: TAB_BAR_HEIGHT,
      borderRadius: 50,
      padding: 4,
    },
    tabsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      position: 'relative',
    },
    indicator: {
      position: 'absolute',
      height: TAB_HEIGHT,
      borderRadius: BORDER_RADIUS_FULL,
      backgroundColor: palette.background.default,
      shadowColor: palette.system.shadow,
      shadowOffset: {
        width: 0,
        height: 4,
      },
      shadowOpacity: 0.6,
      shadowRadius: 4,
      elevation: 3,
    },
    tab: {
      flex: 1,
      height: TAB_HEIGHT,
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      gap: 5,
    },
    badge: {
      position: 'absolute',
      right: -6,
      top: -4,
    },
  });
