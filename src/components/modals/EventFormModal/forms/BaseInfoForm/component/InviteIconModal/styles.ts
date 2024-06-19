import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  iconGridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 12,
  },
  column: {
    flex: 0.2,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column',
    alignSelf: 'center',
    gap: 32,
    marginTop: 16,
  },
});
