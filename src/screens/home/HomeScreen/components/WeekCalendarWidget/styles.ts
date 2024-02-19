import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 50,
    borderWidth: 2,
    borderColor: palette.icon.strokeLight,

    height: 52,

    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
