import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  content: {
    gap: 8,
  },
  wrapper: {
    flex: 1,
  },
  container: {
    height: '100%',
  },
  list: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    backgroundColor: palette.background.default,
  },
  nickname: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    paddingHorizontal: 16,
    marginTop: 16,

    height: 56,

    borderWidth: 1,
    borderRadius: 30,
    borderColor: palette.icon.stroke,
  },
  unfriend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  footer: {
    alignItems: 'center',
    justifyContent: 'center',

    marginTop: 48,
    marginBottom: 32,
  },
});
