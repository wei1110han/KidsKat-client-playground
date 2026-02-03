import { ViewMode } from '@/screens/home/constants';
import palette from '@/themes/palettes/light.palette';
import { StyleSheet } from 'react-native';

export const getStyles = (variant: ViewMode) => {
  const isMineVariant = variant === ViewMode.Mine;

  return StyleSheet.create({
    card: {
      backgroundColor: palette.background.default,
      borderRadius: 20,
      borderTopRightRadius: isMineVariant ? 5 : 20,
      paddingVertical: 20,
      paddingHorizontal: 24,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: isMineVariant
        ? palette.text.secondary
        : palette.icon.strokeLight,
      overflow: 'hidden',
    },
    badge: {
      position: 'absolute',
      top: -1,
      right: -1,
    },
    cardContent: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    avatar: {
      width: 75,
      height: 61,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 20,
    },
    textContent: {
      flex: 1,
      justifyContent: 'center',
    },
    nameTextContainer: {
      flexDirection: 'row',
    },
    subtitleText: {
      lineHeight: 18,
    },
    messageContainer: {
      flex: 1,
      marginTop: 12,
      paddingLeft: 8,
      flexDirection: 'row',
      alignItems: 'center',
    },
    messageText: {
      lineHeight: 22,
      marginLeft: 8,
      flexShrink: 1,
    },
  });
};
