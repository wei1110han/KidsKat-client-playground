import { Tag } from './namespace';

export type TagState = {
  items: Tag.Item[];
  detail: Tag.Detail | null;
};
