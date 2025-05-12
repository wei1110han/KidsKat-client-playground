import { Group } from '@/bus/group';

export interface SelectedItem {
  id: number | null;
  type: 'tag' | 'group' | null;
}

export interface RenderItems {
  item: ExtendedItem;
  index: number;
}

export type ExtendedItem = {
  [K in keyof Group.Item]: K extends 'id' ? number | string : Group.Item[K];
} & { isSpecial: boolean };

export type PaddingKeys = 'big' | 'small';
