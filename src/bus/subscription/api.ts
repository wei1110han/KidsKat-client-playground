import axios from 'axios';
import { Subscription } from './namespace';

export const apiSubscription = {
  createIosItem: (data: Subscription.ReqCreateIosPayload) =>
    axios({ url: '/subscriptions/validate/app-store', method: 'post', data }),

  updateTrial: () =>
    axios({ url: '/subscriptions/trial-reminder', method: 'patch' }),
};
