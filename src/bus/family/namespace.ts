import { Child } from '../child';
import { Invite } from '../invite';
import { User } from '../user';

export namespace Family {
  export type Statuses = 'ACCEPTED' | 'PENDING' | 'DECLINED' | 'null';
  export type Item = {
    id: number;
    nickname: string;
    kidsCount?: number;
    parentsCount?: number;
    friendshipStatus: Statuses | null;
  };
  export type Detail = {
    id: number;
    nickname: string;
    parents: User.Detail[];
    kids: Child.Item[];

    createdAt: string;
  };

  export type ReqFetchItems = {
    phoneNumber: string;
  };
  export type ResFetchItems = {
    families: Item[];
  };

  export type UpdateItemStatusPayload = {
    familyId: number;
    status: Invite.Statuses;
  };

  export type ReqFetchDetail = {
    id?: number;
    withoutLoading?: boolean;
  };

  export type ResFetchDetail = {
    family: Detail;
  };
  export type ReqUpdateMyDetail = {
    nickname: string;
  };
  export type ResUpdateMyDetail = {
    family: Detail;
  };
}
