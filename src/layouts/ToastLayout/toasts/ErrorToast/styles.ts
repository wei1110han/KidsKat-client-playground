import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  content: {
    padding: 16,

    borderRadius: 24,
    borderWidth: 1,
    borderColor: palette.system.error,

    backgroundColor: palette.background.default,

    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  text: {
    flex: 1,
    fontSize: 11,
  },
});
