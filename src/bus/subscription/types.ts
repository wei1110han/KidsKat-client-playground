import { Subscription } from './namespace';

export type SubscriptionState = {
  items: Subscription.Item[];

  isShowedEndedTrial: boolean;

  isBought: boolean;
  isSubscriptionHolder: boolean;
};
