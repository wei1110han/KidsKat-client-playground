import { Platform } from 'react-native';
import {
  Subscription as ISubscription,
  SubscriptionPurchase,
} from 'react-native-iap';

export namespace Subscription {
  export type InternalItemTypes = 'TRIAL' | 'ACTIVE';

  export type InternalItem = {
    status: InternalItemTypes;
    plan: string;
    startDate: string;
    endDate: string;
    nextTrialReminderDate: string;
    trialEndDate: string;
    ownerId: number;
  };
  export type Item = ISubscription;

  export type ReqCreateItem = {
    offer?: {
      token: string;
    };
  };

  export type CreateItemResult = {
    productId: string;
    transactionDate: number;
    transactionId: string;
    transactionReceipt: string;
  };
  export type ReqCreateIosPayload = {
    transactionId: string;
    receiptData: SubscriptionPurchase;
  };
  export type ReqCreateAndroidPayload = {
    purchaseToken: string;
    subscriptionId: string;
  };

  export type ResCreateItem = {};

  export type ReqFetchItem = {};
}
