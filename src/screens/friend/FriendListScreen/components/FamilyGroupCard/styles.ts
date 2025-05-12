import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingVertical: 8,

    borderRadius: 30,
    borderWidth: 1,
    borderColor: palette.icon.stroke,

    flexDirection: 'row',
    alignItems: 'center',

    minHeight: 58,
  },

  content: {
    flex: 1,
  },

  labels: {
    flexDirection: 'row',
    gap: 4,
    paddingRight: 10,
  },
});
