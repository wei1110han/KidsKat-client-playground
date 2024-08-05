import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  content: {
    backgroundColor: palette.text.disabled,

    padding: 16,
    paddingBottom: 27,

    borderRadius: 60,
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
