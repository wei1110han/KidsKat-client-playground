import { Child } from '../child';

export namespace Tag {
  export type Item = { id: number; name: string };

  export type ReqFetchItems = {};
  export type ResFetchItems = {};

  export type Form = {
    name: string;
    kids: Child.Item[];
  };

  export type ReqCreateItem = {};
  export type ResCreateItem = {};

  export type ReqUpdateItem = {
    id: number;
    data: {};
  };
  export type ResUpdateItem = {};

  export type ReqRemoveItem = {
    id: number;
  };
  export type ResRemoveItem = {};
}
