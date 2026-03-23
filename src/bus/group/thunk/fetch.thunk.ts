import { createAsyncThunk } from '@reduxjs/toolkit';
import { Group } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiGroup } from '../api';
import { getTypedError } from '@/helpers';
import { groupActions, groupSelectors } from '@/bus/group';
import { RootState } from '@/store/rootReducer';
import { appSelectors } from '@/bus/app';

export const fetchItems = createAsyncThunk(
  'group/fetchItems',
  async (payload: Group.ReqFetchItems, { dispatch }) => {
    const { withoutLoading, ...rest } = payload;

    try {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'group', loading: true }));
      }

      const response = await apiGroup.fetchItems(rest);

      return response.data;
    } catch (e) {
      console.log('error fetch group items', e);

      return getTypedError(e);
    } finally {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'group', loading: false }));
      }
    }
  },
);

export const fetchDetail = createAsyncThunk(
  'group/fetchDetail',
  async (payload: Group.ReqFetchDetail, { dispatch, getState }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'group', loading: true }));

      const groups = groupSelectors.getItems(getState() as RootState);
      const isAPIConnected = appSelectors.getIsAPIConnected(
        getState() as RootState,
      );

      const group = groups.find(({ id }) => id === payload.id);

      if (group) {
        dispatch(groupActions.saveDetail(group));

        if (!isAPIConnected) {
          return group;
        }
      }

      const response = await apiGroup.fetchDetail(payload);

      return response.data.data;
    } catch (e) {
      console.log('error fetch group detail', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'group', loading: false }));
    }
  },
);
