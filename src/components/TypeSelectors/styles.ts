import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapperBase: {
    borderColor: palette.icon.stroke,
    borderWidth: 1,
    borderRadius: 24,

    padding: 4,
  },
  view: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 4,
  },

  scrollView: {},
  scrollViewContainer: {
    gap: 4,
  },
});
