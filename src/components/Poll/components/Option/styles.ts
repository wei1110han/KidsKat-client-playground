import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    padding: 16,

    borderBottomWidth: 1,
    borderColor: palette.icon.stroke,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  active: {
    backgroundColor: palette.colors.black,
    borderColor: palette.colors.black,
  },

  last: {
    borderBottomWidth: 0,

    borderBottomRightRadius: 30,
    borderBottomLeftRadius: 30,
  },
  first: {
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30,
  },
});
