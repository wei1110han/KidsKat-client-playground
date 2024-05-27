import { Family } from '../family';
import { Invite } from '../invite';

export namespace Friend {
  export type Item = Family.Detail & {
    friendshipStatus: Invite.Statuses;
    note?: string;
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
