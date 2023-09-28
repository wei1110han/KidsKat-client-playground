import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: palette.background.dark,

    paddingHorizontal: 16,
    paddingVertical: 8,

    borderRadius: 30,
    borderWidth: 1,
    borderColor: palette.icon.stroke,

    flexDirection: 'row',
    alignItems: 'center',
  },

  content: {
    flex: 1,
  },
  circle: {
    height: 40,
    width: 40,

    borderRadius: 48,

    backgroundColor: palette.colors.black,

    alignItems: 'center',
    justifyContent: 'center',
  },
});
