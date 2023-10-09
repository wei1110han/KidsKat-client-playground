import { Family } from './namespace';

export type FamilyState = {
  items: Family.Item[];

  myDetail: Family.Detail | null;
  detail: Family.Detail | null;
};
