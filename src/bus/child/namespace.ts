export namespace Child {
  export type Type = 'kid' | 'pet';
  export type TypeItem = {
    id: Type;
    value: string;
  };

  export type Item = {
    name: string;
    age: number;
    avatar: number;
    type: Type;
    id: number;
  };
  export type Detail = Item;

  export type Form = {
    type: TypeItem | null;
    name: string;
    avatar: number;
    age: number;
  };

  export type ReqFetchItems = {};

  export type ReqFetchDetail = {
    id: number;
  };
}
