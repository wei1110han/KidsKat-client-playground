import { RootState } from '@/store/rootReducer';
import { createSelector } from 'reselect';
import { Ui } from './namespace';

export const getLoaders = (state: RootState) => state.ui.loaders;

export const getLoading = (name: Ui.FormName) =>
  createSelector(
    [getLoaders],
    loaders => loaders.find(loader => loader.name === name)?.loading || false,
  );

export const getLoadings = (names: Ui.FormName[]) =>
  createSelector(
    [getLoaders],
    loaders =>
      loaders.find(loader => {
        return names.some(name => name === loader.name && loader.loading);
      })?.loading || false,
  );

export const getForms = (state: RootState) => state.ui.forms;

export const getForm = (name: Ui.FormName) =>
  createSelector(
    [getForms],
    forms => forms.find(form => form.name === name)?.command,
  );

export const getRefreshers = (state: RootState) => state.ui.refresh;
export const getRefresh = (name: Ui.Refresh) =>
  createSelector([getRefreshers], refresh =>
    refresh.find(refresh => refresh === name),
  );

export const getRoute = (state: RootState) => state.ui.route;

export const getGlobalLoading = () =>
  createSelector(
    [getLoaders],
    loaders =>
      loaders.find(loader => loader.global && loader.loading)?.loading || false,
  );
