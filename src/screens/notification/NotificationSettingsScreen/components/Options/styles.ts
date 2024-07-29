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
  center: {
    borderTopColor: palette.icon.stroke,
    borderTopWidth: 1,

    borderBottomColor: palette.icon.stroke,
    borderBottomWidth: 1,
  },

  button: {
    paddingHorizontal: 16,
    paddingRight: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  circleBasis: {
    height: 40,
    width: 40,
    borderRadius: 64,
  },
  circle: {
    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: palette.colors.black,
    borderRadius: 64,
  },
});
