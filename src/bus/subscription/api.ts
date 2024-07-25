import axios from 'axios';
import { Subscription } from './namespace';

export const subscriptionApi = {
  createItem: (data: Subscription.ReqCreatePayload) =>
    axios({ url: '/subscription', method: 'post', data }),
  updateTrial: () =>
    axios({ url: '/subscriptions/trial-reminder', method: 'patch' }),
};
