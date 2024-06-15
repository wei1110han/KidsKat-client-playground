// styles.js

import { StyleSheet } from 'react-native';
import palette from '@/themes/palettes/light.palette'; // Assuming this is defined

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
  iconImage: {
    width: 8,
    height: 4,
    resizeMode: 'contain',
  },
  text: {
    color: 'white',
    textAlign: 'center',
    marginBottom: 4,
  },
});
