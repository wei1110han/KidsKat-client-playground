import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 128,
    borderColor: palette.icon.stroke,
    borderWidth: 1,

    paddingHorizontal: 16,
    paddingVertical: 8,

    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  content: {
    gap: 4,
    flex: 1,
  },
  labels: {
    flexDirection: 'row',
    gap: 4,
  },
});
