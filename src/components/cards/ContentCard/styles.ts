import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    paddingVertical: 24,
    backgroundColor: palette.background.light,
    borderRadius: 30,
    gap: 40,
  },
  wrapper: {
    alignItems: 'center',
    paddingHorizontal: 24,
    gap: 22,
    width: '100%',
  },
  horizontalWrapper: {
    flexDirection: 'row',
    paddingLeft: 24,
    paddingRight: 16,
  },
  buttonContainer: {
    gap: 10,
    paddingHorizontal: 24,
  },
  borderDefaults: {
    borderWidth: 1,
    borderColor: palette.icon.strokeLight,
  },
  text: {
    flexShrink: 1,
  },
});
