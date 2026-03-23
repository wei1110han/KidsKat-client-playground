import { createAsyncThunk } from '@reduxjs/toolkit';
import { Group } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiGroup } from '../api';
import { getTypedError } from '@/helpers';
import { groupActions } from '../slice';
import * as groupSelectors from '../selectors';
import { RootState } from '@/store/rootReducer';
import { appSelectors } from '@/bus/app';

export const searchItem = createAsyncThunk(
  'group/searchItem',
  async (payload: Group.ReqSearchItem, { dispatch, getState }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'group', loading: true }));

      const groups = groupSelectors.getItems(getState() as RootState);
      const isAPIConnected = appSelectors.getIsAPIConnected(
        getState() as RootState,
      );

      const group = groups.find(({ code }) => code === payload.code);

      if (group) {
        dispatch(groupActions.saveDetail(group));

        if (!isAPIConnected) {
          return group;
        }
      }

      const response = await apiGroup.searchItem(payload);

      return response.data.data;
    } catch (e) {
      console.log('error search group by code', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'group', loading: false }));
    }
  },
);
