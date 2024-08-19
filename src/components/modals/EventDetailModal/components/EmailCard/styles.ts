import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 24,

    height: 44,

    backgroundColor: palette.background.light,

    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  text: {
    flex: 1,
  },

  label: {
    width: 30,
    height: 15,

    justifyContent: 'center',
    alignItems: 'center',

    borderRadius: 24,
  },
});
