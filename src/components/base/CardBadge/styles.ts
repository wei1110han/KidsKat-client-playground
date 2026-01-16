import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';
import { CardBadgeVariant } from './CardBadge';

export const getStyles = (variant: CardBadgeVariant) => {
  const isCornerStyle = variant === CardBadgeVariant.Corner;

  return StyleSheet.create({
    wrapper: {
      width: 55,
      height: 22,
      backgroundColor: isCornerStyle ? palette.text.secondary : '',
      borderBottomLeftRadius: isCornerStyle ? 5 : 0,
      paddingTop: isCornerStyle ? 4.5 : 0,
    },
    background: {
      position: 'absolute',
      left: 0,
      top: -4,
      right: 0,
      bottom: 4,
      zIndex: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    shadowAndroid: {
      shadowColor: palette.system.shadow,
      shadowOffset: { width: 1, height: 1 },
      shadowOpacity: 0.4,
      shadowRadius: 3,
      elevation: 5,
    },
    content: {
      zIndex: 1,
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 4,
    },
    shadow: {
      shadowColor: palette.system.shadow,
      shadowOpacity: 1,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
      elevation: 3,
    },
  });
};
