import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    overflow: 'hidden',
    marginTop: 16,
  },

  content: {
    borderWidth: 1,
    borderColor: palette.icon.stroke,
    borderRadius: 24,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  center: {
    borderTopColor: palette.icon.stroke,
    borderTopWidth: 1,

    borderBottomColor: palette.icon.stroke,
    borderBottomWidth: 1,
  },
});
