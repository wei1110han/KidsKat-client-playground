import { Subscription as ISubscription } from 'react-native-iap';

export namespace Subscription {
  export type InternalItemTypes = 'TRIAL' | 'ACTIVE';

  export type InternalItem = {
    endOfTrial: '2024-06-12T21:00:00.000Z';
    nextTrialReminder: '2024-05-12T21:00:00.000Z';
    status: InternalItemTypes;
  };
  export type Item = ISubscription;

  export type ReqCreateItem = {};
  export type CreateItemResult = {
    productId: string;
    transactionDate: number;
    transactionId: string;
    transactionReceipt: string;
  };
  export type ResCreateItem = {};

  export type ReqFetchItem = {};
}
