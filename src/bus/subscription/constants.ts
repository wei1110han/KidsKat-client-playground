import { Platform } from 'react-native';

export const SUBSCRIPTIONS = {
  YEARLY: Platform.OS === 'ios' ? 'kidskat_yearly' : 'kidskat.playdate',
};
