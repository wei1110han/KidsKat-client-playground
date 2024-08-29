import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Family } from '../namespace';
import { apiFamily } from '../api';
import { familyActions } from '../slice';
import { getTypedError } from '@/helpers';
import { inviteActions } from '@/bus/invite';
import { subscriptionActions } from '@/bus/subscription';
import { friendSelectors } from '@/bus/friend';
import { RootState } from '@/store/rootReducer';
import { appSelectors } from '@/bus/app';

import { clearTransactionIOS } from 'react-native-iap';
import { Platform } from 'react-native';

export const fetchItems = createAsyncThunk(
  'family/fetchItems',
  async (payload: Family.ReqFetchItems, { dispatch }) => {
    try {
      dispatch(familyActions.clearItems());

      dispatch(
        uiActions.toggleLoader({ name: 'family', loading: true, global: true }),
      );

      const response = await apiFamily.fetchItems(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch family items thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({
          name: 'family',
          loading: false,
          global: true,
        }),
      );
    }
  },
);

export const fetchDetail = createAsyncThunk(
  'family/fetchDetail',
  async (payload: Family.ReqFetchDetail, { dispatch, getState }) => {
    const { withoutLoading, ...rest } = payload;

    const family = friendSelectors
      .getFullItems(getState() as RootState)
      .find(({ id }) => id === payload.id);

    const isAPIConnected = appSelectors.getIsAPIConnected(
      getState() as RootState,
    );

    if (family) {
      const detail: Family.Detail = {
        id: family.id,
        kids: family.kids,
        createdAt: '',
        nickname: family.nickname,
        parents: family.parents,
        subscription: {
          endDate: '',
          nextTrialReminderDate: '',
          ownerId: 0,
          plan: '',
          receipt: [],
          startDate: '',
          status: 'TRIAL',
          trialEndDate: '',
        },
      };

      dispatch(familyActions.saveDetail(detail));

      if (!isAPIConnected) {
        return {
          data: detail,
          id: payload.id,
        };
      }
    }

    try {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'family', loading: true }));
      }

      const response = await apiFamily.fetchDetail(rest);

      if (!payload.id) {
        const isBought = response.data.subscription?.status === 'ACTIVE';

        if (!isBought && Platform.OS === 'ios') {
          await clearTransactionIOS();
        }

        dispatch(subscriptionActions.updateIsBought(isBought));

        await dispatch(inviteActions.fetchItemsAsync({ type: 'incoming' }));
      }

      return { id: rest?.id, data: response.data };
    } catch (e) {
      console.log('error fetch family detail thunk', e);

      return getTypedError(e);
    } finally {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'family', loading: false }));
      }
    }
  },
);
