import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  inputContainer: {
    minHeight: 64,
    width: 110,
    alignSelf: 'center',
    borderRadius: 24,
  },
  input: {
    textAlign: 'center',
  },
  placeholder: {
    position: 'absolute',
    zIndex: 1,
    top: '25%',
    left: 0,
    right: 0,
    textAlign: 'center',
  },
});
