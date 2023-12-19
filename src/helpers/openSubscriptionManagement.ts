import { SUBSCRIPTIONS } from '@/bus/subscription';
import { Linking, Platform } from 'react-native';
import { deepLinkToSubscriptions } from 'react-native-iap';

export const openSubscriptionManagement = async () => {
  deepLinkToSubscriptions({ sku: SUBSCRIPTIONS.YEARLY });
};
