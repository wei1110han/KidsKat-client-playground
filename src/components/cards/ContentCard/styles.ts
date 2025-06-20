import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 23,
    paddingVertical: 24,
    backgroundColor: 'white',
    borderRadius: 30,
  },
  wrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 22,
    marginBottom: 40,
  },
  horizontalWrapper: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  buttonContainer: {
    width: '100%',
    gap: 10,
  },
  borderDefaults: {
    borderWidth: 1,
    borderColor: palette.icon.strokeLight,
  },
});
