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
      borderRadius: 20,
      borderTopRightRadius: isMine || isPreviouslyAccepted ? 5 : undefined,
      borderWidth: 1,
      borderColor: accentColor,
      overflow: 'hidden',
      paddingHorizontal: 24,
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
    sharedWith: {
      marginTop: 24,
      paddingBottom: 12,
      paddingHorizontal: 8,
    },
    sharedWithAvatars: {
      gap: 16,
      marginTop: 8,
      flexGrow: 1,
    },
    sharedWithKid: {
      alignItems: 'center',
      gap: 4,
      width: 52,
    },
  });
};
