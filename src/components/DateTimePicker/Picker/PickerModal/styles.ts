import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  calendar: {
    marginBottom: 24,
    alignSelf: 'center',
  },

  row: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },

  button: {
    borderWidth: 1,
    borderColor: palette.text.disabled,
    borderRadius: 30,

    paddingHorizontal: 22,
    paddingVertical: 14,

    alignItems: 'center',
  },
  date: { flex: 1 },
});
