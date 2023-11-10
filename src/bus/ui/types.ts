import type { Ui } from './namespace';

export type UiState = {
  loaders: Ui.Loader[];
  forms: Ui.Form[];
  route: string;

  refresh: Ui.Refresh[];
};
