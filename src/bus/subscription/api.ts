import axios, { AxiosPromise } from 'axios';
import { Subscription } from './namespace';
import { Platform } from 'react-native';

const MARKET = Platform.select({
  ios: 'app-store',
  android: 'google-play',
}) as string;

export const apiSubscription = {
  createIosItem: (data: Subscription.ReqCreateIosPayload) =>
    axios({ url: '/subscriptions/validate/app-store', method: 'post', data }),

  createAndroidItem: (data: Subscription.ReqCreateAndroidPayload) =>
    axios({ url: '/subscriptions/validate/google-play', method: 'post', data }),

  updateTrial: () =>
    axios({ url: '/subscriptions/trial-reminder', method: 'patch' }),

  checkItem: (
    data: Subscription.ReqCheckItem | any,
  ): AxiosPromise<Subscription.ResCheckItem> =>
    axios({
      url: `/subscriptions/check-${MARKET}-subscription`,
      method: 'post',
      data,
    }),
};
