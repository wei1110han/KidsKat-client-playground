import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

interface Args {
  isActive: boolean;
  isOutFromMonth: boolean;
  weeksCount: number;
  height: number;
  offset: number;
  subtrahend: number;
}

export const getStyles = ({
  isActive,
  isOutFromMonth,
  height,
  weeksCount,
  offset,
  subtrahend,
}: Args) => {
  const calculatedHeight = (height - subtrahend - offset) / weeksCount;

  return StyleSheet.create({
    wrapper: {
      flex: 1 / 7,

      paddingHorizontal: 8,
      paddingVertical: 4,

      borderLeftColor: palette.icon.stroke,
      borderLeftWidth: 1,
      borderBottomColor: palette.icon.stroke,
      borderBottomWidth: 1,

      backgroundColor: isActive ? palette.background.dark : undefined,

      minHeight: calculatedHeight,
    },
    label: {
      lineHeight: 14,
    },
    content: {
      opacity: isOutFromMonth ? 0.25 : 1,
    },
    events: {
      marginTop: 2,
      gap: 4,
    },
    dots: {
      alignItems: 'center',
    },
    event: {
      height: 15,
      borderRadius: 28,

      width: '100%',

      alignItems: 'flex-end',
      justifyContent: 'center',

      paddingHorizontal: 5,
    },
  });
};
