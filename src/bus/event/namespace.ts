import { Child } from '../child';

export namespace Event {
  export type Types = 'OPEN_HOUSE' | 'HEADING_TO' | 'INVITE';
  export type Item = {
    id: number;
    type: Types;

    hostKids: Child.Item[];

    startDate: string;
    endDate: string;

    oldStartDate: string;
    oldEndDate: string;

    location: string;
    capacity: number;
    note: string;
    hostFamily: number;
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
  export type ResCreateItem = {};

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
  };
  export type ResCancelItem = {};

  export type ReqFetchDetail = {
    id: number;
  };
  export type ResFetchDetail = {
    event: Detail;
  };

  export type ReqFetchFriendsItems = {};
  export type ResFetchFriendsItems = {};

  export type ReqFetchMainItems = {};
  export type ResFetchMainItems = {};

  export type ReqFetchSubItems = {};
  export type ResFetchSubItems = {};

  export type ReqFetchNewItems = {};
  export type ResFetchNewItems = {};

  export type ReqFetchLastItems = {
    type: Types;
  };
  export type ResFetchLastItems = {};

  export type ReqAcceptItem = {
    id: number;
    kids: number[];
  };
  export type ResAcceptItem = {};
}
