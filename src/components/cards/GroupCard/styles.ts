import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    paddingHorizontal: 16,
    paddingVertical: 24,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: palette.icon.stroke,
  },
  content: {
    flex: 1,
    gap: 10,
  },
  groupName: {
    alignSelf: 'center',
    paddingBottom: 10,
  },
  code: {
    alignItems: 'center',
  },
});
