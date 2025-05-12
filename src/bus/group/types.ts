import { Group } from './namespace';

export type GroupState = {
  items: Group.Item[]; //groups
  detail: Group.Detail | null;
};
