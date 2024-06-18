import { Platform, StyleSheet } from 'react-native';
import palette from '@/themes/palettes/light.palette';

export const styles = StyleSheet.create({
  badgeBackground: {
    width: 55,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    textAlign: 'center',
  },
  icon: {
    marginBottom: 2.5,
    marginRight: 3.5,
  },
  text: {
    color: palette.colors.white,
    marginBottom: Platform.OS === 'android' ? 2 : 4,
  },
});
