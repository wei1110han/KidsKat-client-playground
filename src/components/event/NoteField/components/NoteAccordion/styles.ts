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
  headerExpanded: {
    alignItems: 'flex-start',
  },
  iconWrapper: {
    height: 24,
    justifyContent: 'center',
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
