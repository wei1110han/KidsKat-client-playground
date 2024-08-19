import { Subscription } from './namespace';

export type SubscriptionState = {
  items: Subscription.Item[];

  isBought: boolean;
  isSubscriptionHolder: boolean;
};
