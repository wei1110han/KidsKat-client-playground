import { StyleSheet } from 'react-native';
import palette from '@/themes/palettes/light.palette';

export const styles = StyleSheet.create({
  description: {
    margin: 16,
    height: 84,
    alignItems: 'center',
  },
  textArea: {
    height: 200,
    marginBottom: 16,
    marginHorizontal: 16,
    borderRadius: 24,
    backgroundColor: palette.background.gray,
  },
  textContent: {
    marginHorizontal: 16,
    marginVertical: 12,
    height: 50,
  },
  inputContainer: {
    height: 175,
    paddingHorizontal: 0,
    borderRadius: 0,
    borderWidth: 0,
  },
  inputText: {
    textAlignVertical: 'top',
    height: 175,
  },
  descriptionText: {
    marginTop: 16,
    fontSize: 14,
    paddingHorizontal: 26,
    textAlign: 'center',
  },
  footer: {
    paddingVertical: 16,
  },
  toFriendsBlock: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  toFriendsButtonText: {
    color: palette.colors.blue,
  },
});
