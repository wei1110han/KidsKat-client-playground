import { Fonts } from '@/themes';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    gap: 16,
    paddingLeft: 8,
  },
  content: {
    flex: 1,
    borderWidth: 1,
    borderColor: palette.text.disabled,
    paddingTop: 10,
    borderRadius: 20,
    borderBottomRightRadius: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
