import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import moment from 'moment-timezone';
import { getAvailablePurchases } from 'react-native-iap';
import { apiSubscription } from '../api';
import { Platform } from 'react-native';
import { SUBSCRIPTIONS } from '../constants';

export const checkStatus = createAsyncThunk(
  'subscription/checkStatus',
  async () => {
    try {
      const activePurchases = await getAvailablePurchases({
        onlyIncludeActiveItems: true,
        automaticallyFinishRestoredTransactions: true,
      });

      if (!activePurchases.length) return false;

      let latestSubscription = activePurchases[0];

      activePurchases.forEach(item => {
        const thisDate = new Date(item.transactionDate);
        const theMostNewerDate = new Date(latestSubscription.transactionDate);

        if (moment(thisDate).isAfter(theMostNewerDate)) {
          latestSubscription = item;
        }
      });

      if (latestSubscription) {
        const response = await apiSubscription.checkItem(
          Platform.OS === 'ios'
            ? {
                signedReceipt: latestSubscription.transactionReceipt,
              }
            : {
                purchaseToken: latestSubscription.purchaseToken,
                subscriptionId: SUBSCRIPTIONS.YEARLY,
              },
        );

        return response.data.status === 1;
      }

      return false;
    } catch (e) {
      console.log('error check subscription status', e);

      return getTypedError(e);
    }
  },
);

// export const checkStatus = createAsyncThunk(
//   'subscription/checkStatus',
//   async ({}) => {
//     console.log('here111');
//
//   },
// );
