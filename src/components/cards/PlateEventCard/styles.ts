import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  width: number;
}

export const getStyles = ({ width }: Args) => {
  const styles = StyleSheet.create({
    wrapper: {
      borderWidth: 1,
      borderColor: palette.text.secondary,
      borderRadius: 40,
      paddingVertical: 16,
      paddingHorizontal: 8,
      height: 152,
      width: width * 0.5 - 32,

      justifyContent: 'space-between',
    },
    isNotReacted: {
      borderStyle: 'dashed',
      borderColor: palette.text.disabled,
    },
    reschedule: {
      marginVertical: 5,

      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
    },
    dot: {
      height: 8,
      width: 8,
      borderRadius: 8,

      backgroundColor: palette.colors.black,
    },
    rescheduleTitle: {
      textDecorationLine: 'line-through',
    },
    header: {
      flexDirection: 'row',
      gap: 12,

      padding: 12,
      paddingBottom: 0,

      height: 44,
    },
    time: {
      paddingLeft: 12,
    },

    avatar: {
      alignSelf: 'flex-end',
      transform: [{ translateY: -8 }],
    },
    footer: {
      flex: 1,
      paddingTop: 20,
    },
    childName: {
      paddingRight: 48,
      paddingLeft: 12,
    },
    mine: {
      position: 'absolute',
      alignSelf: 'center',
      bottom: -12,
    },
  });

  return { styles };
};
