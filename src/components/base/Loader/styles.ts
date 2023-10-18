import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    // backgroundColor: '#000',
    backgroundColor: 'transparent',

    zIndex: 4,
  },
  pressable: {
    ...StyleSheet.absoluteFillObject,

    alignItems: 'center',
    justifyContent: 'center',

    zIndex: 3,
  },
});
