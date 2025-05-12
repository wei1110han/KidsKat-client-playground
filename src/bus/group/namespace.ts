export namespace Group {
  export type OwnerFamily = {
    id: number;
    nickname: string;
  };

  export type Item = {
    id: number;
    name: string;
    code: number;
    passcode: number;
    ownerFamily: OwnerFamily;
    participatedFamilies: OwnerFamily[];
  };

  export type Detail = Item & {};

  export type ReqFetchDetail = {
    id: number;
  };

  export type ResFetchDetail = {
    data: Detail;
  };

  export type ReqSearchItem = {
    code: number;
  };

  export type ResSearchItem = {
    data: Item;
  };

  export type ReqCreateGroup = Form;

  export type Form = {
    name: string;
    passcode?: number;
    deletedFamiliesIds?: number[];
  };

  export type ResCreateGroup = {
    data: Item;
  };

  export type ReqUpdateItem = {
    id: number;
    data: {
      name: string;
      passcode?: number;
      deletedFamiliesIds?: number[];
    };
  };

  export type ResUpdateItem = {
    data: Item;
  };

  export type ReqRemoveItem = {
    id: number;
  };

  export type ResRemoveItem = {};

  export type ReqFetchItems = {
    withoutLoading?: boolean;
  };

  export type ResFetchItems = {
    data: Item[];
  };

  export type JoinForm = {
    passcode: string;
  };

  export type ReqJoinItem = {
    id: number;
    data: {
      passcode: number;
    };
  };

  export type ResJoinItem = {
    data: Item;
  };

  export type ReqLeaveItem = {
    id: number;
  };

  export type ResLeaveItem = {
    id: number;
  };
}
