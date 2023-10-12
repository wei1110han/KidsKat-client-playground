export namespace Invite {
  export type Statuses = 'ACCEPTED' | 'PENDING';
  export type Types = 'incoming' | 'outgoing';

  export type Item = {};

  export type ReqCreateItem = {
    note: string;
    friendFamilyId: number;
  };
  export type ResCreateItem = {
    friendship: {
      status: Statuses;
    };
  };

  export type ReqFetchItems = {
    type: Types;
  };
  export type ResFetchItems = {
    requests: Item[];
  };

  export type ReqAcceptItem = {};
  export type ResAcceptItem = {};

  export type ReqDeclineItem = {};
  export type ResDeclineItem = {};
}
