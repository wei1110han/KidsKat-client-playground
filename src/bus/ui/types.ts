import type { Ui } from './namespace';

export type UiState = {
  loaders: Ui.Loader[];
  forms: Ui.Form[];
  route: Ui.Route | null;

  refresh: Ui.Refresh[];
};
