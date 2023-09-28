import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    width: 46,
    padding: 4,

    borderRadius: 46,
  },
  circle: {
    height: 18,
    width: 18,

    borderRadius: 18,

    backgroundColor: palette.background.default,
  },
});
