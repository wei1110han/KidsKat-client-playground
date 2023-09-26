import { RootState } from '@/store/rootReducer';
import { createSelector } from 'reselect';
import { Ui } from './namespace';

export const getLoaders = (state: RootState) => state.ui.loaders;

export const getLoading = (name: Ui.FormName) =>
  createSelector(
    [getLoaders],
    loaders => loaders.find(loader => loader.name === name)?.loading,
  );

export const getProjects = (state: RootState) => state.project.items;

export const getCurrentProject = (id: Ui.ProjectId) =>
  createSelector([getProjects], projects =>
    projects.find(project => project.id === id),
  );

export const getForms = (state: RootState) => state.ui.forms;

export const getForm = (name: Ui.FormName) =>
  createSelector(
    [getForms],
    forms => forms.find(form => form.name === name)?.command,
  );

export const getOpenLink = (state: RootState) => state.ui.link;
