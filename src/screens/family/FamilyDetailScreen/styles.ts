import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  content: {
    paddingHorizontal: 12,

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
  },
  sectionHeader: {
    backgroundColor: palette.background.default,
  },
});
