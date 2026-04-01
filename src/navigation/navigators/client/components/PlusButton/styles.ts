import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    backgroundColor: palette.colors.yellow,

    width: 32,
    height: 32,

    borderRadius: 32,

    alignItems: 'center',
    justifyContent: 'center',
  },
});
