import { Child } from '../child';

export namespace Tag {
  export type Item = { id: number; title: string };
  export type Detail = Item & {
    kids: Child.Item[];
  };

  export type ReqFetchItems = {
    withoutLoading?: boolean;
  };
  export type ResFetchItems = {
    tags: Item[];
  };

  export type ReqFetchDetail = {
    id: number;
  };
  export type ResFetchDetail = {
    tag: Detail;
  };

  export type Form = {
    title: string;
    kids: Child.Item[];
  };

  export type ReqCreateItem = Omit<Form, 'kids'> & {
    kids: number[];
  };
  export type ResCreateItem = {
    tag: Item;
  };

  export type ReqUpdateItem = {
    id: number;
    data: Omit<Form, 'kids'> & {
      kids: number[];
    };
  };
  export type ResUpdateItem = {
    tag: Item;
  };

  export type ReqRemoveItem = {
    id: number;
  };
  export type ResRemoveItem = {};
}
