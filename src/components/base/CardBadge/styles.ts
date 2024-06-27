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
    top: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,

    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    marginTop: 1,
    zIndex: 1,

    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',

    gap: 4,
  },
});
