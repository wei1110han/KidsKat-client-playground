import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: palette.border.default,

    paddingVertical: 20,
    paddingHorizontal: 32,
    marginTop: 36,
  },

  header: {
    alignItems: 'center',
  },
  description: {
    marginTop: 22,
    textAlign: 'center',
  },

  footer: {
    marginTop: 22,
    paddingHorizontal: 4,
  },
});
