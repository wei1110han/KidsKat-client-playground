import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    justifyContent: 'flex-end',
    width: '100%',
    backgroundColor: palette.background.overlay,
  },
  content: {
    backgroundColor: palette.background.default,

    padding: 16,

    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,

    width: '100%',
  },
  close: {
    alignSelf: 'flex-end',
  },
  text: {
    textAlign: 'center',
  },
  icon: {
    alignSelf: 'center',
    marginBottom: 27,
    marginTop: 24,
  },
  button: {
    marginTop: 18,
  },
});
