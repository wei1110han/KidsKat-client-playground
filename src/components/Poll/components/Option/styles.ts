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

  last: {
    borderBottomWidth: 0,
  },
});
