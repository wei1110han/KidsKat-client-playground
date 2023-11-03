import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  content: {
    gap: 8,
  },
  wrapper: {
    flex: 1,
  },
  container: {
    height: '100%',
  },
  list: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    backgroundColor: palette.background.default,
  },
  section: {
    marginTop: 12,
    gap: 8,
  },
  items: {
    gap: 8,
  },
});
