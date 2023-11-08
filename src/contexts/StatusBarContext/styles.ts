import palette from '@/themes/palettes/light.palette';
import { StatusBar, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingTop: StatusBar.currentHeight,
    backgroundColor: palette.background.default,
  },
});
