import { Tag } from '../tag';

export namespace Child {
  export type Type = 'KID' | 'PET';
  export type InvitationStatuses = 'NO_REPLY' | 'COMING';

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

    status?: InvitationStatuses;
    familyId?: number;
    isFriend?: boolean;
    family?: {
      nickname: string;
    };
    tags?: Tag.Item[];
  };
  export type Detail = Item;

  export type Form = {
    type: TypeItem;
    name: string;
    avatar: number;
    age: number;
  };

  export type ReqFetchItems = {};
  export type ResFetchItems = {
    data: Item[];
  };

  export type ReqFetchDetail = {
    id: number;
  };
  export type ResFetchDetail = Detail;
  export type ReqCreateItem = Omit<Form, 'type' | 'age'> & {
    type: Type;
    birthYear: number;
  };
  export type ResCreateItem = Item;
  export type ReqRemoveItem = {
    id: number;
  };
  export type ResRemoveItem = {};

  export type ReqUpdateItem = {
    id: number;
    data: Omit<Form, 'type' | 'age'> & {
      type: Type;
      birthYear: number;
    };
  };
  export type ResUpdateItem = Item;
}
