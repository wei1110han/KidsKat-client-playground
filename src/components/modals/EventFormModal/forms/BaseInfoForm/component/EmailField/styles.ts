import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    gap: 20,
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
    justifyContent: 'center',
    marginRight: 5,
    marginBottom: 18,
  },
});
