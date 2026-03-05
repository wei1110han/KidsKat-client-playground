import { Child } from '../child';
import { Invite } from '../invite';
import { Subscription } from '../subscription';
import { User } from '../user';

export namespace Family {
  export type Statuses = 'ACCEPTED' | 'PENDING' | 'REJECTED' | 'null';
  export type Item = {
    id: number;
    nickname: string;
    kids: Child.Item[];
    parents: User.Detail[];
    friendshipStatus: Statuses | null;
    updatedAt: string;
    createdAt: string;
  };
  export type Detail = {
    id: number;
    nickname: string;
    parents: User.Detail[];
    kids: Child.Item[];

    createdAt: string;

    subscription: Subscription.InternalItem;
  };

  export type ReqFetchItems = {
    phoneNumbers: string[];
  };
  export type ResFetchItems = {
    data: Item[];
  };

  export type UpdateItemStatusPayload = {
    familyId: number;
    status: Invite.Statuses;
  };

  export type ReqFetchDetail = {
    id?: number;
    withoutLoading?: boolean;
  };

  export type ResFetchDetail = Detail;
  export type ReqUpdateMyDetail = {
    nickname: string;
  };
  export type ResUpdateMyDetail = Detail;
}
