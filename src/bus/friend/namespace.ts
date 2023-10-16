import { Family } from '../family';
import { Invite } from '../invite';

export namespace Friend {
  export type Item = Family.Detail & {
    friendshipStatus: Invite.Statuses;
  };

  export type ReqFetchItems = {};
  export type ResFetchItems = {
    friends: Item[];
  };

  export type ReqRemoveItem = {
    id: number;
  };
}
