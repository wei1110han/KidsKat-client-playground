import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  container: {
    gap: 8,
  },
  section: {
    gap: 8,
    paddingBottom: 12,
  },
  list: {
    flex: 1,
  },
  footer: {
    marginBottom: 16,
  },
  divider: {
    borderTopColor: palette.icon.stroke,
    borderTopWidth: 1,
    marginTop: 24,
    paddingTop: 24,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 25,
  },
});
