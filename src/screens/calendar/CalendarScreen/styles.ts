import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  content: {
    flex: 1,

    borderRightColor: palette.icon.stroke,
    borderRightWidth: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,

    marginBottom: 28,
    paddingTop: 8,

    borderTopWidth: 1,
    borderTopColor: palette.icon.stroke,
  },
});
