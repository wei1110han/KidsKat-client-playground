import { Platform, StyleSheet } from 'react-native';
import palette from '@/themes/palettes/light.palette';

export const styles = StyleSheet.create({
  wrapper: {
    width: 55,
    height: 22,
  },
  background: {
    position: 'absolute',
    left: 0,
    top: -4,
    right: 0,
    bottom: 4,
    zIndex: 0,

    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    height: Platform.OS === 'ios' ? 12 : 14,

    marginTop: Platform.OS === 'android' ? -4 : -1,
    zIndex: 1,

    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',

    gap: 4,
  },
  moreIcon: {
    marginTop: 4,
  },
  shadow: {
    shadowColor: palette.system.shadow,
    shadowOpacity: 1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
});
