import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },

  comingSoonWrapper: {
    position: 'absolute',
    right: -6,

    backgroundColor: palette.colors.blue,

    borderRadius: 10,
    paddingHorizontal: 3,
    paddingVertical: 1,
  },
});
