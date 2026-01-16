import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  childrenWrapper: {
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  children: {
    gap: 16,

    marginVertical: 8,
  },
  receivers: {
    gap: 16,
    paddingTop: 8,
  },
  receiver: {
    flexDirection: 'row',
    gap: 4,
  },
  emails: {
    flexDirection: 'column-reverse',
  },
  receiverClose: {
    marginTop: -8,
  },
  emailAddButton: {
    marginBottom: 16,
    marginLeft: 8,
  },
  footer: {
    flexDirection: 'row',
    gap: 8,
    paddingBottom: 4,
  },
  button: {
    flex: 1,
  },
  addChildButton: {
    justifyContent: 'center',
  },
  noteWrapper: {
    borderWidth: 1,
    borderColor: palette.text.disabled,
    borderRadius: 24,

    paddingHorizontal: 16,
    paddingVertical: 12,

    marginBottom: 24,
  },
});
