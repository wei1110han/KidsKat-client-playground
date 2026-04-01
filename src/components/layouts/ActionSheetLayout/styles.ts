import { isIos } from '@/constants';
import palette from '@/themes/palettes/light.palette';
import { Platform, StyleSheet } from 'react-native';
import { ANDROID_SPACING } from '@/constants';

interface Props {
  bottom: number;
  top: number;
  height: number;
}

export const getStyles = ({ bottom, height, top }: Props) =>
  StyleSheet.create({
    safeAreaView: {
      flex: 1,
      zIndex: 3,
      paddingBottom: Math.max(bottom, isIos ? 0 : ANDROID_SPACING),
      paddingTop: top,
    },
    blur: {
      ...StyleSheet.absoluteFillObject,
    },
    titleArea: {
      flex: 1,
    },
    titleWrapper: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    avoiding: {
      justifyContent: 'flex-end',

      maxHeight: height - 16,
      flex: 1,
    },
    content: {
      backgroundColor: palette.background.default,

      borderTopLeftRadius: 30,
      borderTopRightRadius: 30,

      paddingBottom: 8,

      maxHeight: height - Math.max(bottom, ANDROID_SPACING) - top - 16,

      marginTop: top,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',

      paddingVertical: 16,
      paddingTop: 16,
    },
    additionalHeaderStyle: {
      paddingVertical: 12,
    },
    footer: {
      backgroundColor: palette.background.default,

      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,

      height:
        Platform.OS === 'ios' ? bottom : Math.max(bottom, ANDROID_SPACING),
      zIndex: 2,
    },
  });
