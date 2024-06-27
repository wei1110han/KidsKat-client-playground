import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',

    gap: 24,
  },
  field: {
    flex: 1,
  },
  fieldContainer: {
    backgroundColor: palette.text.white,
  },
  fieldBorder: {
    borderColor: palette.text.white,
  },
  icon: {
    marginTop: 18,
  },
});
