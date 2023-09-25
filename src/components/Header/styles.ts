import { StatusBar, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,

    marginTop: StatusBar.currentHeight,
    paddingVertical: 8,
  },
  title: {
    flex: 1,
  },
});
