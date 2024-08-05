import axios from 'axios';
import { Subscription } from './namespace';

export const apiSubscription = {
  createIosItem: (data: Subscription.ReqCreateIosPayload) =>
    axios({ url: '/subscriptions/validate/app-store', method: 'post', data }),
  // TODO: specify the type of the data
  createAndroidItem: (data: Subscription.ReqCreateAndroidPayload) =>
    axios({ url: '/subscriptions/validate/google-play', method: 'post', data }),

  updateTrial: () =>
    axios({ url: '/subscriptions/trial-reminder', method: 'patch' }),
};
