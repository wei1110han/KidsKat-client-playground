import { Child } from '../child';

export namespace Event {
  export type EventTypes = 'OPEN_HOUSE' | 'HEADING_TO' | 'INVITE';
  export type Item = {
    id: number;
    type: EventTypes;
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
    type: EventTypes | '';
    location: string;
    date: {
      endTime: string;
      startTime: string;
      date: string;
    };
    capacity: number;
    note: string;
    senders: number[];
    receivers: Child.Item[];
  };

  export type ReqCreateItem = {};
  export type ResCreateItem = {};

  export type ReqFetchDetail = {
    id: number;
  };
  export type ResFetchDetail = {};

  export type ReqFetchMainItems = {};
  export type ResFetchMainItems = {};

  export type ReqFetchSubItems = {};
  export type ResFetchSubItems = {};

  export type ReqFetchLastItems = {};
  export type ResFetchLastItems = {};
}
