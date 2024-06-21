import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  isNotReacted: boolean;
}

export const getStyles = ({ isNotReacted }: Args) => {
  const styles = StyleSheet.create({
    wrapper: {
      borderWidth: 1,
      borderColor: isNotReacted ? palette.icon.stroke : palette.text.secondary,
      borderRadius: 40,
      paddingVertical: 16,
      paddingHorizontal: 8,
      height: 152,
      width: '48.8%',
      justifyContent: 'space-between',
    },
    new: {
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
    },
    time: {
      paddingLeft: 12,
      paddingRight: 0,
      height: 20,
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
