import { StyleSheet } from 'react-native';
import { getCardAccentColor } from './helpers';

interface Args {
  isMine: boolean;
  isPreviouslyAccepted: boolean;
}

export const getStyles = ({ isMine, isPreviouslyAccepted }: Args) => {
  const accentColor = getCardAccentColor({ isMine, isPreviouslyAccepted });

  return StyleSheet.create({
    wrapper: {
      position: 'relative',
      gap: 20,
      borderRadius: 20,
      borderTopRightRadius: isMine || isPreviouslyAccepted ? 5 : undefined,
      borderWidth: 1,
      borderColor: accentColor,
      paddingVertical: 20,
      paddingHorizontal: 24,
      overflow: 'hidden',
      width: '100%',
    },
    label: {
      position: 'absolute',
      top: 0,
      right: 0,
      backgroundColor: accentColor,
      width: 55,
      height: 22,
      alignItems: 'center',
      justifyContent: 'center',
      borderBottomLeftRadius: 5,
    },
  });
};
