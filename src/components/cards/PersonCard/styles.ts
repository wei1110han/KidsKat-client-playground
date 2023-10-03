import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

    borderRadius: 30,
    borderWidth: 1,
    borderColor: palette.icon.stroke,

    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  title: { flex: 1 },
  circle: {
    height: 40,

    borderRadius: 40,

    alignItems: 'center',
    justifyContent: 'center',
  },
  activeCircle: {
    width: 40,

    backgroundColor: palette.colors.black,
  },
});
