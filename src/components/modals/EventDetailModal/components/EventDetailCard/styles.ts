import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = ({ isMine }: { isMine: boolean }) =>
  StyleSheet.create({
    wrapper: {
      position: 'relative',
      gap: 20,
      borderRadius: 20,
      borderTopRightRadius: isMine ? 5 : undefined,
      borderWidth: 1,
      borderColor: isMine ? palette.text.secondary : palette.border.light,
      padding: 24,
      overflow: 'hidden',
    },
    label: {
      position: 'absolute',
      top: 0,
      right: 0,
      backgroundColor: palette.text.secondary,
      width: 55,
      height: 22,
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomLeftRadius: 5,
    },
    centeredRow32: {
      flexDirection: 'row',
      gap: 32,
      alignItems: 'center',
    },
    fullStretch: {
      flex: 1,
    },
  });
