export namespace Child {
  export type Type = 'KID' | 'PET';
  export type TypeItem = {
    id: Type;
    value: string;
  };

  export type Item = {
    name: string;
    birthYear: number;
    avatar: number;
    type: Type;
    id: number;
  };
  export type Detail = Item;

  export type Form = {
    type: TypeItem;
    name: string;
    avatar: number;
    birthYear: number;
  };

  export type ReqFetchItems = {};
  export type ResFetchItems = {
    kids: Item[];
  };

  export type ReqFetchDetail = {
    id: number;
  };
  export type ResFetchDetail = {
    kid: Detail;
  };

  export type ReqCreateItem = Omit<Form, 'type'> & {
    type: Type;
  };
  export type ResCreateItem = {
    kid: Item;
  };

  export type ReqRemoveItem = {
    id: number;
  };
  export type ResRemoveItem = {};

  export type ReqUpdateItem = {
    id: number;
    data: Omit<Form, 'type'> & {
      type: Type;
    };
  };
  export type ResUpdateItem = {
    kid: Item;
  };
}
