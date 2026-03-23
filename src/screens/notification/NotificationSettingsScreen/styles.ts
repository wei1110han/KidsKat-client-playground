import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
  },
  fields: {
    gap: 24,
    marginTop: 16,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingLeft: 16,
    paddingRight: 10,
  },
  card: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingBottom: 120,
  },
});
