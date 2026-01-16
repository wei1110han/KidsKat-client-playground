import { ViewMode } from '../../constants';

export const TOGGLE_MAP = {
  [ViewMode.Mine]: ViewMode.Friends,
  [ViewMode.Friends]: ViewMode.Mine,
};
