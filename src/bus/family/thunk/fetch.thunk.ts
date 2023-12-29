import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Family } from '../namespace';
import { apiFamily } from '../api';
import { familyActions } from '../slice';
import { getTypedError } from '@/helpers';
import { inviteActions } from '@/bus/invite';

export const fetchItems = createAsyncThunk(
  'family/fetchItems',
  async (payload: Family.ReqFetchItems, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'family', loading: true, global: true }),
      );

      const response = await apiFamily.fetchItems(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch family items thunk', e);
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
  async (payload: Family.ReqFetchDetail, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'family', loading: true }));
      dispatch(familyActions[payload.id ? 'clearDetail' : 'clearMyDetail']());

      const response = await apiFamily.fetchDetail(payload);

      if (!payload.id) {
        await dispatch(inviteActions.fetchItemsAsync({ type: 'incoming' }));
      }

      return { id: payload?.id, data: response.data };
    } catch (e) {
      console.log('error fetch family detail thunk', e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'family', loading: false }));
    }
  },
);
