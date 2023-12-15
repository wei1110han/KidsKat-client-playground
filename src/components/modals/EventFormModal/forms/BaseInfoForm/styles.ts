import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  capacityWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,

    paddingHorizontal: 8,
  },
  capacityTitle: {
    marginBottom: 10,

    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  capacityInput: {
    flex: 1,
  },
  childrenWrapper: {
    paddingHorizontal: 8,
    marginVertical: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  children: {
    flexDirection: 'row',
    gap: 16,

    marginVertical: 8,
  },
  receivers: {
    gap: 8,
    paddingTop: 8,
  },
  receiver: {
    flexDirection: 'row',
    gap: 4,
  },
  receiverClose: {
    marginTop: -8,
  },
});
