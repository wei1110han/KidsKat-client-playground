import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },

  comingSoonWrapper: {
    position: 'absolute',
    right: 0,

    backgroundColor: palette.colors.blue,

    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 1,
  },
});
