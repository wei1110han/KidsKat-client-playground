import { Child } from '../child';

export namespace Event {
  export type Types = 'OPEN_HOUSE' | 'HEADING_TO' | 'INVITE';
  export type Statuses = 'CREATED' | 'CANCELED';
  export type Item = {
    id: number;
    type: Types;

    hostKids: Child.Item[];
    guestKids?: Child.Item[];

    startDate: string;
    endDate: string;

    oldStartDate: string;
    oldEndDate: string;

    location: string;
    capacity: number;
    note: string;
    hostFamily: number;
    status: Statuses;

    isNotReacted?: boolean;
  };

  export type ItemsObject = {
    [key: string]: Item[];
  };

  export type Detail = Item & {
    guestKids: Child.Item[];
  };

  export type Form = {
    type: Types | '';
    location: string;
    date: {
      endTime: string;
      startTime: string;
      date: string;
    };
    capacity?: number;
    note: string;
    hostKids: number[];
    guestKids: Child.Item[];
  };

  export type ReqCreateItem = Omit<Form, 'guestKids' | 'date'> & {
    guestKids: number[];
    startDate: string;
    endDate: string;
  };
  export type ResCreateItem = {
    event: Item;
  };

  export type GuestKid = {
    id: number;
    forRemoving?: boolean;
  };

  export type ReqUpdateItem = {
    id: number;
    data: Partial<
      Omit<Form, 'guestKids' | 'date'> & {
        guestKids: GuestKid[];
        startDate: string;
        endDate: string;
      }
    >;
  };
  export type ResUpdateItem = {
    event: Detail;
  };

  export type ReqCancelItem = {
    id: number;
    note: string;

    date: string;
    type: Types;
  };
  export type ResCancelItem = {};

  export type ReqFetchDetail = {
    id: number;
  };
  export type ResFetchDetail = {
    event: Detail;
  };

  export type ReqFetchFriendsItems = {
    endDate: string;
    startDate: string;
    friendKidId?: number;
  };
  export type ResFetchFriendsItems = {
    events: ItemsObject;
  };

  export type ReqFetchMainItems = {
    endDate: string;
    startDate: string;
    myKidId?: number;
  };
  export type ResFetchMainItems = {
    events: ItemsObject;
  };

  export type ReqFetchSubItems = {
    endDate: string;
    startDate: string;
    myKidId?: number;
  };
  export type ResFetchSubItems = {
    events: ItemsObject;
  };

  export type ReqFetchNewItems = {
    offset: number;
    limit: number;
    startDate?: string;
    endDate?: string;
    myKidId?: number;
  };
  export type ResFetchNewItems = {
    events: Item[];
  };

  export type ReqFetchLastItems = {
    type: Types;
  };
  export type ResFetchLastItems = {
    events: Item[];
  };

  export type ReqAcceptItem = {
    id: number;
    comingKids?: number[];
    noReplyKids?: number[];
    kidsIds?: number[];

    date: string;
    type: Types;
  };
  export type ResAcceptItem = {};
}
