import { Platform } from 'react-native';
import { TransitionPresets } from '@react-navigation/stack';

export const OPTIONS = {
  ...Platform.select({
    ios: { ...TransitionPresets.ModalFadeTransition },
    android: { ...TransitionPresets.DefaultTransition },
  }),
  headerShown: false,
};
