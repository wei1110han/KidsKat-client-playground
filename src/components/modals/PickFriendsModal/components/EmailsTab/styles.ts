import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  textArea: {
    height: 200,
    marginTop: 10,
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
});
