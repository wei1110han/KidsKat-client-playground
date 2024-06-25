import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    // width: '100%',
    gap: 16,
    paddingLeft: 8,
  },
  content: {
    borderWidth: 1,
    borderColor: palette.text.disabled,

    padding: 10,

    flex: 1,
    borderRadius: 20,
    borderBottomLeftRadius: 0,
  },
});
