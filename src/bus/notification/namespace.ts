import { Event } from '../event';
import { Family } from '../family';
import { Friend } from '../friend';
import { Group } from '../group';

export namespace Notification {
  export type Types =
    | 'NEW_EVENT_CREATED'
    | 'EVENT_UPDATED'
    | 'FRIENDSHIP_REQUEST_ACCEPTED'
    | 'EVENT_CANCELED'
    | 'FRIENDSHIP_REQUEST_RECEIVED'
    | 'FRIENDSHIP_REQUEST_REJECTED'
    | 'INVITATION_REPLIED'
    | 'EVENT_NOTE_UPDATED'
    | 'GROUP_JOINED'
    | 'GUEST_NOTE_CREATED'
    | 'GUEST_NOTE_UPDATED'

    //Internal
    | 'EVENT_REMINDER';

  export enum NotificationCategory {
    FRIENDS = 'FRIENDS',
    EVENTS = 'EVENTS',
  }

  export type NotificationEvent = Event.Item & {
    guestNoteText?: string;
  };

  export type Item = {
    id: number;
    type: Types;
    event: NotificationEvent | null;
    friendship: Friend.Item;
    receiverFamily: Family.Item;
    senderFamily: Family.Item;
    group: Group.Item;
    reminderType?: 'HOUR' | 'WEEK' | 'DAY';
    createdAt: string;
    updatedAt: string;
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
    data: Item[];
  };

  export type ReqRemoveItem = { id: number };
  export type ResRemoveItem = {};
}
