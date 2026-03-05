import { createAsyncThunk } from '@reduxjs/toolkit';
import { Child } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiChild } from '../api';
import { getTypedError } from '@/helpers';
import { familyActions } from '@/bus/family';
import { getDetail } from '../selectors';
import { RootState } from '@/store/rootReducer';

export const removeItem = createAsyncThunk(
  'child/removeItem',
  async (payload: Child.ReqRemoveItem, { dispatch, getState }) => {
    const detail = getDetail(getState() as RootState);

    try {
      dispatch(
        uiActions.toggleLoader({ name: 'child_actions', loading: true }),
      );

      await apiChild.removeItem(payload);

      await dispatch(familyActions.fetchDetailAsync({}));

      return payload;
    } catch (e) {
      console.log('error remove child item thunk', e);

      const childName = detail?.name
        ? `${detail.name[0].toUpperCase()}${detail.name.slice(1)}`
        : 'This kid';

      return getTypedError(
        e,
        `${childName} is hosting or participating in some future events. Please cancel those events or participation before you delete the profile.`,
      );
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'child_actions', loading: false }),
      );
    }
  },
);
