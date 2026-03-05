import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    flexGrow: 1,
  },
  textTitle: {
    marginVertical: 16,
    textAlign: 'center',
  },
  button: {
    flex: 1,
  },
  emptyButtons: {
    gap: 8,
    marginTop: 16,
    paddingBottom: 64,
    flexDirection: 'row',
  },
  buttonPadding: {
    paddingHorizontal: 68,
  },
  inviteButton: {
    alignSelf: 'center',
    width: '60%',
    paddingBottom: 78,
  },
});
