export namespace Invite {
  export type Statuses = 'ACCEPTED' | 'PENDING';
  export type Types = 'incoming' | 'outgoing';

  export type Item = {
    familyNickname: string;
    id: number;
    note?: string;
    status: Statuses | null;
    familyId: number;
  };

  export type ReqCreateItem = {
    note: string;
    friendFamilyId: number;
  };
  export type ResCreateItem = {
    // friendship: {
    status?: Invite.Statuses;
    friendship: {
      status: Invite.Statuses;
    };
    // };
  };

  export type ReqFetchItems = {
    type: Types;
    withoutLoading?: boolean;
  };
  export type ResFetchItems = {
    requests: Item[];
  };

  export type ReqAcceptItem = {
    friendFamilyId: number;
    id: number;
  };
  export type ResAcceptItem = {};

  export type ReqDeclineItem = {
    friendFamilyId: number;
    id: number;
  };
  export type ResDeclineItem = {};
}
