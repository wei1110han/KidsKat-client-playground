import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 36,
    borderColor: palette.icon.stroke,
    borderWidth: 1,

    paddingHorizontal: 16,
    paddingVertical: 8,

    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  content: {
    gap: 2,
    flex: 1,
  },
  circle: {
    height: 40,
    width: 40,
    backgroundColor: palette.colors.black,
    borderRadius: 40,

    justifyContent: 'center',
    alignItems: 'center',
  },
});
