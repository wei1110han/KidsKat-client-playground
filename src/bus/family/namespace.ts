export namespace Family {
  export type Statuses = 'ACCEPTED' | 'PENDING';
  export type Item = {
    id: number;
    nickname: string;
    kidsCount: number;
    parentsCount: number;
    friendshipStatus: Statuses | null;
  };

  export type ReqFetchItems = {
    phoneNumber: string;
  };
  export type ResFetchItems = {
    families: Item[];
  };

  export type ReqCreateInviteItem = {
    note: string;
    friendFamilyId: number;
  };
  export type ResCreateInviteItem = {
    friendship: {
      status: Statuses;
    };
  };
}
