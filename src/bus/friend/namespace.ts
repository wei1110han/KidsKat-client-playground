import { Child } from '../child';
import { Family } from '../family';
import { Invite } from '../invite';
import { User } from '../user';

export namespace Friend {
  export type Item = Family.Detail & {
    id: 151;
    kids: Child.Item[];
    nickname: 'Qweweweewe';
    parents: User.Detail[];
    note?: string;
    friendshipStatus: Invite.Statuses;
  };

  export type ReqFetchItems = {
    tagId?: number;
    withoutLoading?: boolean;
  };
  export type ResFetchItems = {
    data: Item[];
  };

  export type ReqRemoveItem = {
    id: number;
  };
}
