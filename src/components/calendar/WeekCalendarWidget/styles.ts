import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 50,
    borderWidth: 1,
    borderColor: palette.border.default,

    padding: 8,

    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
