import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    padding: 16,

    borderWidth: 1,
    borderColor: palette.icon.stroke,
    borderRadius: 12,

    marginVertical: 8,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

    marginBottom: 4,
  },
  subTitle: {
    flex: 1,
  },
  footer: {
    marginTop: 16,

    flexDirection: 'row',
    gap: 16,
  },
  button: {
    flex: 1,
  },
});
