import axios from 'axios';
import { Subscription } from './namespace';

export const subscriptionApi = {
  createItem: (data: Subscription.CreateItemResult) =>
    axios({ url: '/subscription', method: 'post', data }),
  updateTrial: () => axios({ url: '/family/trial-reminder', method: 'put' }),
};
