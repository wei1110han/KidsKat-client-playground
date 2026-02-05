import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    gap: 8,
  },
  text: {
    flex: 1,
  },
  textMask: {
    position: 'absolute',
    opacity: 0,
    zIndex: -1,
  },
});
