import { StyleSheet, Platform } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingTop: Platform.OS === 'ios' ? 0 : 10,
    paddingBottom: 16,
  },
  title: {
    height: 32,
    lineHeight: 32,
  },
  titleWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
  },
});
