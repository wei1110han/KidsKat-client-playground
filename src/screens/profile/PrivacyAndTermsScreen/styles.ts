import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  content: {
    flex: 1,

    borderWidth: 1,
    borderColor: palette.icon.stroke,
    borderRadius: 30,
    paddingVertical: 8,
  },
  scroll: {},
});
