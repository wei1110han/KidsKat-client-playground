import { Child } from '../child';
import { User } from '../user';

export namespace Family {
  export type Statuses = 'ACCEPTED' | 'PENDING';
  export type Item = {
    id: number;
    nickname: string;
    kidsCount: number;
    parentsCount: number;
    friendshipStatus: Statuses | null;
  };
  export type Detail = {
    id: number;
    nickname: string;
    parents: User.Detail[];
    kids: Child.Item[];
  };

  export type ReqFetchItems = {
    phoneNumber: string;
  };
  export type ResFetchItems = {
    families: Item[];
  };

  export type ReqCreateInviteItem = {
    note: string;
    friendFamilyId: number;
  };
  export type ResCreateInviteItem = {
    friendship: {
      status: Statuses;
    };
  };

  export type ReqFetchDetail = {
    id?: number;
  };

  export type ResFetchDetail = {
    family: Detail;
  };
}
