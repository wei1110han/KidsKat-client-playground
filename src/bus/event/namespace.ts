import { Child } from '../child';

export namespace Event {
  export type Types = 'OPEN_HOUSE' | 'HEADING_TO' | 'INVITE';
  export type Item = {
    id: number;
    type: Types;
    creator: {
      name: string;
      type: Child.Type;
      avatar: number;
    };

    startTimestamp: string;
    endTimestamp: string;

    location: string;
  };
  export type Detail = Item & {};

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

  export type ReqUpdateItem = {
    id: number;
    data: {};
  };
  export type ResUpdateItem = {};

  export type ReqCancelItem = {
    id: number;
  };
  export type ResCancelItem = {};

  export type ReqFetchDetail = {
    id: number;
  };
  export type ResFetchDetail = {};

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
}
