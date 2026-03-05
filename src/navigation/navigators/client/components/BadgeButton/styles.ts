import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: palette.colors.darkOrange,
    height: 16,
    minWidth: 16,
    paddingHorizontal: 2,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countText: {
    lineHeight: 16.5,
  },
});
