import { Subscription as ISubscription } from 'react-native-iap';

export namespace Subscription {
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
