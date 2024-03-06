import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  content: {
    alignItems: 'center',
    justifyContent: 'center',

    zIndex: 3,

    flex: 1,

    backgroundColor: '#00000020',
  },
  loader: {
    alignItems: 'center',
    justifyContent: 'center',

    height: '100%',
    width: '100%',
  },
});
