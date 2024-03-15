import { Event } from '../event';
import { Family } from '../family';
import { Friend } from '../friend';
import { User } from '../user';

export namespace Notification {
  export type Types =
    | 'CREATED_EVENT'
    | 'UPDATED_EVENT'
    | 'REQUEST_ACCEPTED'
    | 'CANCELED_EVENT'
    | 'FRIENDSHIP_CONNECTION'
    | 'REQUEST_NOT_ACCEPTED'
    | 'REPLIED_EVENT'

    //Internal
    | 'EVENT_REMINDER';

  export type Item = {
    id: number;
    type: Types;
    event: Event.Item | null;
    friendship: Friend.Item;
    family: Family.Item;
  };

  export type Data = {
    type: Types;
    notification: string;
    name?: string;
    body?: string;
    title?: string;
  };

  export type ReqFetchItems = {
    withoutLoading?: boolean;
  };
  export type ResFetchItems = {
    notifications: Item[];
  };

  export type ReqRemoveItems = {};
  export type ResRemoveItems = {};

  export type ReqRemoveItem = { id: number };
  export type ResRemoveItem = {};
}
