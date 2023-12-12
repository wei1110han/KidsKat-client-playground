import { SUBSCRIPTIONS } from '@/bus/subscription';
import { Linking, Platform } from 'react-native';

export const openSubscriptionManagement = async () => {
  const url = Platform.select({
    ios: 'https://buy.itunes.apple.com/WebObjects/MZFinance.woa/wa/manageSubscriptions',
    android: `https://play.google.com/store/account/subscriptions?package=com.kidskat&sku=${SUBSCRIPTIONS.YEARLY}`,
  });
  if (url) {
    await Linking.openURL(url);
  }
};
